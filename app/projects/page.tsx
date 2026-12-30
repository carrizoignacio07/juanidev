import { useState } from "react";
import { fetchHttp } from "../lib/fetchHttp";

export default function ProjectsPage() {
  const [projects, setProjects] = useState({});
  const data = fetchHttp("/projects", setProjects);
  console.log(data);
  
  return (
    <>
      <h1>Projects Page</h1>
    </>
  );
}
