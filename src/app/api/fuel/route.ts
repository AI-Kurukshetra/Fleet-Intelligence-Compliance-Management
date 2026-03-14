import { createCrudHandlers } from "@/lib/database";

export const { GET, POST, PUT, DELETE } = createCrudHandlers("fuel_transactions");
