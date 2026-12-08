import { supabase } from "@/app/api/config/supabase";
import { fetchThanks } from "../fetchThanks";
// import onlyGetMw from '../middleware/onlyGetMw.js';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ creator: string }> },
) {
  const { creator } = await params;

  const { data, error } = await fetchThanks(supabase).eq("creator", creator);

  if (error) {
    console.error("Error fetching thank:", error.message);
    return Response.json(
      {
        error: "Failed to fetching thank",
      },
      { status: 500 },
    );
  }

  return Response.json(data, { status: 200 });
}
