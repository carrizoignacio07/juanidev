export const fetchCourses = (supabase) =>
  supabase
    .from("courses")
    .select(
      `
    *,
    course_technologies (
      technologies (
        id,
        name,
        category,
        icon
      )
    )
  `,
    )
    .order("id", { ascending: true });
