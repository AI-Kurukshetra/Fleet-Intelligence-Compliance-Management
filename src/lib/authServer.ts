import { createRecord, findRecordByField } from "@/lib/database";

export const registerUser = async (email: string, password: string) => {
  const existing = await findRecordByField("users", "email", email);
  if (existing.data) {
    return { error: "User already exists." };
  }

  const result = await createRecord("users", { email, password });
  return { data: { id: result.data.id, email: result.data.email } };
};

export const loginUser = async (email: string, password: string) => {
  const existing = await findRecordByField("users", "email", email);
  if (!existing.data) {
    return { error: "Invalid credentials." };
  }

  if (existing.data.password !== password) {
    return { error: "Invalid credentials." };
  }

  return { data: { id: existing.data.id, email: existing.data.email } };
};
