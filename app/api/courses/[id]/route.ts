import { supabase } from "@/app/api/config/supabase";
import { fetchCourses } from "../fetchCourses";
// import onlyGetMw from '../middleware/onlyGetMw.js';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const { data, error } = await fetchCourses(supabase).eq("id", id);

  if (error) {
    console.error("Error fetching course:", error.message);
    return Response.json(
      {
        error: "Failed to fetch courses",
      },
      { status: 500 },
    );
  }

  return Response.json(data, { status: 200 });
}
