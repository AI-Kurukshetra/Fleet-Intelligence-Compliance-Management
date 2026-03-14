import { createCrudHandlers } from "@/lib/database";

export const { GET, POST, PUT, DELETE } = createCrudHandlers("compliance_reports");
