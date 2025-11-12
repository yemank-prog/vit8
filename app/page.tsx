

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Home() {
  const pathname = usePathname();
  const isDarkMode = pathname === "/dark-mode";

  return (
    <div className={clsx("container", { "dark-mode": isDarkMode })}>
      <h1>Next.js Dark Mode Example</h1>

      <nav>
        <Link href="/light-mode">
          <button>Light Mode</button>
        </Link>
        <Link href="/dark-mode">
          <button>Dark Mode</button>
        </Link>
      </nav>

      <p>Current route: {pathname}</p>
    </div>
  );
}
