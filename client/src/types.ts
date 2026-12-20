// What ONE task looks like. The server sends tasks in this shape.
export type Task = {
  _id: string;   // unique id made by MongoDB
  title: string; // the text, for example "Buy milk"
  done: boolean; // true = finished, false = not finished
};



/* export type Task = {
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

export type StatusFilter = "all" | "pending" | "done"; */