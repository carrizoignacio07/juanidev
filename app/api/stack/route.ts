import { supabase } from "@/app/api/config/supabase";
import { fetchTechnologies } from "./fetchTechnologies";
// import onlyGetMw from '../middleware/onlyGetMw.js';

export async function GET() {
  const { data, error } = await fetchTechnologies(supabase);

  if (error) {
    console.error("Error fetching technologies:", error.message);
    return Response.json(
      {
        error: "Failed to fetch technologies",
      },
      { status: 500 },
    );
  }

  return Response.json(data, { status: 200 });
}
