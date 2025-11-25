import { ThemeToggleButton } from "@/components/theme-toggle-button";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-background/80 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <span>Next.js App Router Examples</span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggleButton />
        </div>
      </div>
    </header>
  );
}
