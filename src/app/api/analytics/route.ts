import { createCrudHandlers } from "@/lib/database";

export const { GET, POST, PUT, DELETE } = createCrudHandlers("performance_metrics");
