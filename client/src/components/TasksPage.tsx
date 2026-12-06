import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { api } from "../api";
import { useDebounce } from "../hooks/useDebounce";
import type { StatusFilter, Task, TasksResponse } from "../types";
import Pagination from "./Pagination";
import TaskTable from "./TaskTable";

const PAGE_SIZE = 5;

type Props = { email: string; onLogout: () => void };

export default function TasksPage({ email, onLogout }: Props) {
  const [data, setData] = useState<TasksResponse>({ tasks: [], total: 0, page: 1, pages: 1 });
  const [newTitle, setNewTitle] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search);
  const reload = () => setReloadKey((k) => k + 1);

  // Load tasks whenever search, filter, page or reloadKey changes
  useEffect(() => {
    const params = new URLSearchParams({
      search: debouncedSearch,
      status,
      page: String(page),
      limit: String(PAGE_SIZE),
    });

    api<TasksResponse>(`/tasks?${params.toString()}`)
      .then((result) => {
        setData(result);
        setError("");
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [debouncedSearch, status, page, reloadKey]);

  // Runs an action and shows any error in one place
  async function run(action: () => Promise<unknown>) {
    try {
      setError("");
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    run(async () => {
      await api<Task>("/tasks", { method: "POST", body: JSON.stringify({ title: newTitle }) });
      setNewTitle("");
      setPage(1);
      reload();
    });
  }

  function handleToggle(task: Task) {
    run(async () => {
      await api(`/tasks/${task._id}`, { method: "PUT", body: JSON.stringify({ done: !task.done }) });
      reload();
    });
  }

  function handleSave(id: string, title: string) {
    run(async () => {
      await api(`/tasks/${id}`, { method: "PUT", body: JSON.stringify({ title }) });
      reload();
    });
  }

  function handleDelete(id: string) {
    run(async () => {
      await api(`/tasks/${id}`, { method: "DELETE" });
      // If we deleted the last task on this page, go back one page
      if (data.tasks.length === 1 && page > 1) setPage(page - 1);
      else reload();
    });
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Tasks</h1>
          <div className="text-right text-sm text-gray-500">
            <p>{email}</p>
            <button onClick={onLogout} className="text-red-600 hover:underline">
              Logout
            </button>
          </div>
        </div>

        {/* Add form */}
        <form onSubmit={handleAdd} className="flex gap-2">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New task"
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          <button className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
            Add
          </button>
        </form>

        {/* Search + filter */}
        <div className="mt-4 flex gap-2">
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search tasks..."
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as StatusFilter);
              setPage(1);
            }}
            className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="done">Done</option>
          </select>
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        {/* Table */}
        <div className="mt-4 overflow-x-auto">
          {loading ? (
            <p className="py-8 text-center text-gray-500">Loading...</p>
          ) : (
            <TaskTable
              tasks={data.tasks}
              onToggle={handleToggle}
              onSave={handleSave}
              onDelete={handleDelete}
            />
          )}
        </div>

        <Pagination page={data.page} pages={data.pages} total={data.total} onChange={setPage} />
      </div>
    </div>
  );
}