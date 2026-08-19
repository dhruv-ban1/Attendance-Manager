import { supabase } from "../lib/supabase";

// Get all workers
export async function getWorkers() {
  const { data, error } = await supabase
    .from("workers")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw error;
  }

  return data;
}

// Add a new worker
export async function createWorker(name, role) {
  const { data, error } = await supabase
    .from("workers")
    .insert({
      name,
      role: role || "Worker",
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

// Delete a worker
export async function deleteWorker(workerId) {
  const { error } = await supabase
    .from("workers")
    .delete()
    .eq("id", workerId);

  if (error) {
    throw error;
  }
}