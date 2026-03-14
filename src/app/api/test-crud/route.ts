import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseServer";

export async function GET() {
  try {
    console.log("CRUD test running");
    const results: Record<string, string> = {};

    const drivers = await supabase.from("drivers").select("*").limit(1);
    results.drivers = drivers.error
      ? drivers.error.message
      : "Drivers API OK";

    const vehicles = await supabase.from("vehicles").select("*").limit(1);
    results.vehicles = vehicles.error
      ? vehicles.error.message
      : "Vehicles API OK";

    const trips = await supabase.from("trips").select("*").limit(1);
    results.trips = trips.error ? trips.error.message : "Trips API OK";

    const loads = await supabase.from("loads").select("*").limit(1);
    results.loads = loads.error ? loads.error.message : "Loads API OK";

    const inspections = await supabase.from("inspections").select("*").limit(1);
    results.inspections = inspections.error
      ? inspections.error.message
      : "Inspections API OK";

    return NextResponse.json({
      success: true,
      message: "CRUD test completed",
      results,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}
