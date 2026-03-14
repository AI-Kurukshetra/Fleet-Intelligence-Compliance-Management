import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseServer";

export async function GET() {
  const [
    driversResult,
    vehiclesResult,
    tripsResult,
    completedTripsResult,
    alertsResult,
  ] = await Promise.all([
    supabase.from("drivers").select("*", { count: "exact", head: true }),
    supabase.from("vehicles").select("*", { count: "exact", head: true }),
    supabase.from("trips").select("*", { count: "exact", head: true }),
    supabase
      .from("trips")
      .select("*", { count: "exact", head: true })
      .eq("status", "completed"),
    supabase
      .from("alerts")
      .select("*", { count: "exact", head: true })
      .eq("status", "Open"),
  ]);

  if (
    driversResult.error ||
    vehiclesResult.error ||
    tripsResult.error ||
    completedTripsResult.error ||
    alertsResult.error
  ) {
    return NextResponse.json(
      {
        error:
          driversResult.error?.message ||
          vehiclesResult.error?.message ||
          tripsResult.error?.message ||
          completedTripsResult.error?.message ||
          alertsResult.error?.message ||
          "Unable to load dashboard analytics.",
      },
      { status: 500 }
    );
  }

  const totalTrips = tripsResult.count ?? 0;
  const completedTrips = completedTripsResult.count ?? 0;
  const complianceRate = totalTrips
    ? Math.round((completedTrips / totalTrips) * 100)
    : 0;

  return NextResponse.json({
    drivers_count: driversResult.count ?? 0,
    vehicles_count: vehiclesResult.count ?? 0,
    trips_count: totalTrips,
    alerts_open: alertsResult.count ?? 0,
    compliance_rate: complianceRate,
  });
}
