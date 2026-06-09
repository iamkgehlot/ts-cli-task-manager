type tasks = {
  id: number;
  taskname: string;
  status: status;
};
type status = "pending" | "done" | "deleted";
export type { tasks, status };
