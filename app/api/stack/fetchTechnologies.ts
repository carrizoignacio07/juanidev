export const fetchTechnologies = (supabase) =>
  supabase
    .from("technologies")
    .select(
      `
            id,
            name,
            category,
            icon
            `,
    )
    .order("id", { ascending: true });
