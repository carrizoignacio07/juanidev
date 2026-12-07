import { supabase } from "@/app/api/config/supabase";
import { fetchProjects } from "../fetchProjects";
// import onlyGetMw from '../middleware/onlyGetMw.js';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  console.log(id);

  const { data, error } = await fetchProjects(supabase).eq("id", id);

  if (error) {
    console.error("Error fetching project:", error.message);
    return Response.json(
      {
        error: "Failed to fetch project",
      },
      { status: 404 },
    );
  }

  return Response.json(data, { status: 200 });
}
