import React from "react";
import Link from "next/link";
import { Counter } from "@/components/features/counter";

export const NavigationBar: React.FunctionComponent = () => {
  return (
    <header className="w-full bg-sidebar shadow-md border-b border-sidebar-border">
      <nav className="container flex items-center justify-between py-4">
        <ul className="flex gap-8">
          <li>
            <Link href="/" className="text-lg font-semibold text-sidebar-foreground hover:text-primary transition-colors">Home</Link>
          </li>
          <li>
            <Link href="/about" className="text-lg font-semibold text-sidebar-foreground hover:text-primary transition-colors">About</Link>
          </li>
          <li>
            <Link href="/about/projects" className="text-lg font-semibold text-sidebar-foreground hover:text-primary transition-colors">Projects</Link>
          </li>
        </ul>
        <div className="flex items-center gap-4">
          <Counter />
        </div>
      </nav>
    </header>
  );
};