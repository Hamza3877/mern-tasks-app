export type Task = {
  _id: string;
  title: string;
  done: boolean;
  createdAt: string;
};

export type TasksResponse = {
  tasks: Task[];
  total: number;
  page: number;
  pages: number;
};

export type StatusFilter = "all" | "pending" | "done";