import { supabase } from "../lib/supabase";

// Get attendance records for a specific date
export async function getAttendanceByDate(date) {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .eq("date", date);

  if (error) {
    throw error;
  }

  return data;
}

// Get all attendance records
export async function getAllAttendance() {
  const { data, error } = await supabase
    .from("attendance")
    .select("*")
    .order("date", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

// Create or update attendance
export async function upsertAttendance({
  workerId,
  date,
  status,
}) {
  const { data, error } = await supabase
    .from("attendance")
    .upsert(
      {
        worker_id: workerId,
        date,
        status,
        marked_at: new Date().toISOString(),
      },
      {
        onConflict: "worker_id,date",
      }
    )
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}