import { supabase } from "@/app/api/config/supabase";
import { fetchThanks } from "./fetchThanks";
// import onlyGetMw from '../middleware/onlyGetMw.js';

export async function GET() {
  const { data, error } = await fetchThanks(supabase);

  if (error) {
    console.error("Error fetching thanks:", error.message);
    return Response.json(
      {
        error: "Failed to fetching thanks",
      },
      { status: 500 },
    );
  }

  return Response.json(data, { status: 200 });
}
