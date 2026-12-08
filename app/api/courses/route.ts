import { supabase } from "@/app/api/config/supabase";
import { fetchCourses } from "./fetchCourses";
// import onlyGetMw from '../middleware/onlyGetMw.js';

export async function GET() {
  const { data, error } = await fetchCourses(supabase);

  if (error) {
    console.error("Error fetching courses:", error.message);
    return Response.json(
      {
        error: "Failed to fetch courses",
      },
      { status: 500 },
    );
  }

  return Response.json(data, { status: 200 });
}
