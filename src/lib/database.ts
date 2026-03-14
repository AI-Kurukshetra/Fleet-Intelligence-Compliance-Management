import { NextResponse } from "next/server";
import { getSupabaseServer } from "@/lib/supabaseServer";

export type RecordData = {
  id: string;
  created_at: string;
  updated_at?: string;
  [key: string]: unknown;
};

type CrudResult<T> = { data: T; source: "supabase" | "memory" };

type MemoryStore = Record<string, RecordData[]>;

const memoryStore: MemoryStore = {};

const getTable = (table: string) => {
  if (!memoryStore[table]) {
    memoryStore[table] = [];
  }
  return memoryStore[table];
};

const nowIso = () => new Date().toISOString();

const buildRecord = (payload: Record<string, unknown>): RecordData => ({
  id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
  created_at: nowIso(),
  ...payload,
});

export const listRecords = async (table: string): Promise<CrudResult<RecordData[]>> => {
  const { supabase, error } = getSupabaseServer();

  if (error || !supabase) {
    return { data: [...getTable(table)], source: "memory" };
  }

  const { data, error: queryError } = await supabase
    .from(table)
    .select("*")
    .order("created_at", { ascending: false });

  if (queryError) {
    return { data: [...getTable(table)], source: "memory" };
  }

  return { data: (data as RecordData[]) ?? [], source: "supabase" };
};

export const createRecord = async (
  table: string,
  payload: Record<string, unknown>
): Promise<CrudResult<RecordData>> => {
  const { supabase, error } = getSupabaseServer();

  if (error || !supabase) {
    const record = buildRecord(payload);
    getTable(table).unshift(record);
    return { data: record, source: "memory" };
  }

  const { data, error: queryError } = await supabase
    .from(table)
    .insert(payload)
    .select()
    .single();

  if (queryError || !data) {
    const record = buildRecord(payload);
    getTable(table).unshift(record);
    return { data: record, source: "memory" };
  }

  return { data: data as RecordData, source: "supabase" };
};

export const updateRecord = async (
  table: string,
  id: string,
  payload: Record<string, unknown>
): Promise<CrudResult<RecordData | null>> => {
  const { supabase, error } = getSupabaseServer();

  if (error || !supabase) {
    const tableData = getTable(table);
    const index = tableData.findIndex((item) => item.id === id);
    if (index === -1) {
      return { data: null, source: "memory" };
    }
    const updated = {
      ...tableData[index],
      ...payload,
      updated_at: nowIso(),
    };
    tableData[index] = updated;
    return { data: updated, source: "memory" };
  }

  const { data, error: queryError } = await supabase
    .from(table)
    .update({ ...payload, updated_at: nowIso() })
    .eq("id", id)
    .select()
    .single();

  if (queryError || !data) {
    const tableData = getTable(table);
    const index = tableData.findIndex((item) => item.id === id);
    if (index === -1) {
      return { data: null, source: "memory" };
    }
    const updated = {
      ...tableData[index],
      ...payload,
      updated_at: nowIso(),
    };
    tableData[index] = updated;
    return { data: updated, source: "memory" };
  }

  return { data: data as RecordData, source: "supabase" };
};

export const deleteRecord = async (
  table: string,
  id: string
): Promise<CrudResult<RecordData | null>> => {
  const { supabase, error } = getSupabaseServer();

  if (error || !supabase) {
    const tableData = getTable(table);
    const index = tableData.findIndex((item) => item.id === id);
    if (index === -1) {
      return { data: null, source: "memory" };
    }
    const [removed] = tableData.splice(index, 1);
    return { data: removed, source: "memory" };
  }

  const { data, error: queryError } = await supabase
    .from(table)
    .delete()
    .eq("id", id)
    .select()
    .single();

  if (queryError || !data) {
    const tableData = getTable(table);
    const index = tableData.findIndex((item) => item.id === id);
    if (index === -1) {
      return { data: null, source: "memory" };
    }
    const [removed] = tableData.splice(index, 1);
    return { data: removed, source: "memory" };
  }

  return { data: data as RecordData, source: "supabase" };
};

export const findRecordByField = async (
  table: string,
  field: string,
  value: string
): Promise<CrudResult<RecordData | null>> => {
  const { supabase, error } = getSupabaseServer();

  if (error || !supabase) {
    const record = getTable(table).find((item) => item[field] === value) ?? null;
    return { data: record ?? null, source: "memory" };
  }

  const { data, error: queryError } = await supabase
    .from(table)
    .select("*")
    .eq(field, value)
    .maybeSingle();

  if (queryError) {
    const record = getTable(table).find((item) => item[field] === value) ?? null;
    return { data: record ?? null, source: "memory" };
  }

  return { data: (data as RecordData) ?? null, source: "supabase" };
};

type CrudHandlers = {
  GET: () => Promise<NextResponse>;
  POST: (request: Request) => Promise<NextResponse>;
  PUT: (request: Request) => Promise<NextResponse>;
  DELETE: (request: Request) => Promise<NextResponse>;
};

export const createCrudHandlers = (table: string): CrudHandlers => ({
  GET: async () => {
    const result = await listRecords(table);
    return NextResponse.json({ data: result.data, source: result.source });
  },
  POST: async (request: Request) => {
    const body = (await request.json().catch(() => null)) as
      | Record<string, unknown>
      | null;

    if (!body) {
      return NextResponse.json(
        { error: "Request body is required." },
        { status: 400 }
      );
    }

    const result = await createRecord(table, body);
    return NextResponse.json({ data: result.data, source: result.source }, { status: 201 });
  },
  PUT: async (request: Request) => {
    const body = (await request.json().catch(() => null)) as
      | Record<string, unknown>
      | null;
    const id =
      (body?.id as string | undefined) ??
      new URL(request.url).searchParams.get("id") ??
      undefined;

    if (!id) {
      return NextResponse.json(
        { error: "Record id is required." },
        { status: 400 }
      );
    }

    const { id: _ignored, ...payload } = body ?? {};
    const result = await updateRecord(table, id, payload);

    if (!result.data) {
      return NextResponse.json(
        { error: "Record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: result.data, source: result.source });
  },
  DELETE: async (request: Request) => {
    const body = (await request.json().catch(() => null)) as
      | Record<string, unknown>
      | null;
    const id =
      (body?.id as string | undefined) ??
      new URL(request.url).searchParams.get("id") ??
      undefined;

    if (!id) {
      return NextResponse.json(
        { error: "Record id is required." },
        { status: 400 }
      );
    }

    const result = await deleteRecord(table, id);

    if (!result.data) {
      return NextResponse.json(
        { error: "Record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: result.data, source: result.source });
  },
});
