import { supabase } from "@/app/api/config/supabase";
import { fetchTechnologies } from "../fetchTechnologies";
// import onlyGetMw from '../middleware/onlyGetMw.js';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const { data, error } = await fetchTechnologies(supabase).eq("id", id);

  if (error) {
    console.error("Error fetching technology:", error.message);
    return Response.json(
      {
        error: "Failed to fetch technology",
      },
      { status: 500 },
    );
  }

  return Response.json(data, { status: 200 });
}
