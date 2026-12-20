import type { Task } from "../types";

// The things this component receives from its parent (TasksPage)
type Props = {
  tasks: Task[];                    // the list of tasks to show
  onToggle: (task: Task) => void;   // a function: tick or untick a task
  onEdit: (task: Task) => void;     // a function: edit a task
  onDelete: (id: string) => void;   // a function: delete a task
};

export default function TaskTable({ tasks, onToggle, onEdit, onDelete }: Props) {
  // no tasks? show a message and stop here
  if (tasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <table className="w-full text-left">
      <thead>
        <tr>
          <th>Done</th>
          <th>Title</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {/* make one row for each task */}
        {tasks.map((task) => (
          <tr key={task._id} className="border-t">
            <td className="py-2">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task)}
              />
            </td>
            <td className={task.done ? "text-gray-400 line-through" : ""}>
              {task.title}
            </td>
            <td>
              <button onClick={() => onEdit(task)} className="mr-3 text-blue-600">
                Edit
              </button>
              <button onClick={() => onDelete(task._id)} className="text-red-600">
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


/* import { useState } from "react";
import type { Task } from "../types";

type Props = {
  tasks: Task[];
  onToggle: (task: Task) => void;
  onSave: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskTable({ tasks, onToggle, onSave, onDelete }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  function startEdit(task: Task) {
    setEditingId(task._id);
    setEditTitle(task.title);
  }

  function saveEdit(id: string) {
    if (!editTitle.trim()) return;
    onSave(id, editTitle.trim());
    setEditingId(null);
  }

  if (tasks.length === 0) {
    return <p className="py-8 text-center text-gray-400">No tasks found.</p>;
  }

  return (
    <table className="w-full text-left text-sm">
      <thead className="border-b border-gray-200 text-gray-500">
        <tr>
          <th className="w-14 py-2">Done</th>
          <th>Title</th>
          <th>Created</th>
          <th className="text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {tasks.map((task) => {
          const isEditing = editingId === task._id;
          return (
            <tr key={task._id}>
              <td className="py-2">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => onToggle(task)}
                  className="h-4 w-4"
                />
              </td>

              <td className="pr-2">
                {isEditing ? (
                  <input
                    autoFocus
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit(task._id);
                      if (e.key === "Escape") setEditingId(null);
                    }}
                    className="w-full rounded border border-gray-300 px-2 py-1 outline-none focus:border-blue-500"
                  />
                ) : (
                  <span className={task.done ? "text-gray-400 line-through" : "text-gray-800"}>
                    {task.title}
                  </span>
                )}
              </td>

              <td className="whitespace-nowrap text-gray-500">
                {new Date(task.createdAt).toLocaleDateString()}
              </td>

              <td className="space-x-2 whitespace-nowrap text-right">
                {isEditing ? (
                  <>
                    <button
                      onClick={() => saveEdit(task._id)}
                      className="text-green-600 hover:underline"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-gray-500 hover:underline"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(task)}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(task._id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
} */