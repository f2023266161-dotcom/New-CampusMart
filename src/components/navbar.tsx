import Link from "next/link";
import { NavLink } from "@/components/nav-link";

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-indigo-600">
          CampusMart
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <NavLink href="/listings">Browse</NavLink>
          <NavLink href="/sell">Sell</NavLink>
          <Link
            href={{ pathname: "/listings", query: { category: "books" } }}
            className="text-muted-foreground hover:text-foreground"
          >
            Books
          </Link>
        </div>
      </nav>
    </header>
  );
}