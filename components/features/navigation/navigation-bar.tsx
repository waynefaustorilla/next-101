import React from "react";
import Link from "next/link";
import { Counter } from "@/components/features/counter";

export const NavigationBar: React.FunctionComponent = () => {
  return (
    <header className={"p-20 border border-yellow-400"}>
      <ul className={"flex space-x-4"}>
        <li>
          <Link href={"/"}>Home</Link>
        </li>

        <li>
          <Link href={"/about"}>About</Link>
        </li>

        <li>
          <Link href={"/about/projects"}>Projects</Link>
        </li>
      </ul>

      <Counter />
    </header>
  );
};