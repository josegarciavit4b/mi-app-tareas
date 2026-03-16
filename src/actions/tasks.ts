"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type Task = {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
};

export async function getTasks(): Promise<Task[]> {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return [];
  }

  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching tasks:", error);
    return [];
  }

  return data || [];
}

export async function addTask(formData: FormData) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { error: "No autorizado" };
  }

  const title = formData.get("title") as string;
  const description = formData.get("description") as string | null;

  if (!title) {
    return { error: "El título es requerido" };
  }

  const { error } = await supabase.from("tasks").insert({
    title,
    description,
    user_id: user.id,
    completed: false,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function toggleTask(id: string, completed: boolean) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from("tasks")
    .update({ completed })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteTask(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}
