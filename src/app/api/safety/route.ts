import { createCrudHandlers } from "@/lib/database";

export const { GET, POST, PUT, DELETE } = createCrudHandlers("safety_events");
