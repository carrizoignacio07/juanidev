import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="p-4 flex items-center justify-between gap-5 font-sans">
      <Link href="/projects">Projects</Link>
      <Link href="/stack">Stack</Link>
      <Link href="/thanks">Thanks</Link>
      <Link href="/about">About me</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}
