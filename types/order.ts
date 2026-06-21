export type Order = {
  id: string;
  customer: string;
  date?: string;
  amount: string;
  status: "Completed" | "Pending" | "Cancelled";
};