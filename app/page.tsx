import Image from "next/image";
import React from "react";

export default function Home() {
  return (
    <div className="container flex flex-col items-center justify-center min-h-[70vh] py-16">
      <h1 className="text-5xl font-extrabold text-primary mb-6 text-center">Welcome to Wayne's Portfolio</h1>
      <p className="text-xl text-muted-foreground mb-8 text-center max-w-2xl">
        Explore my projects, blog, and more. This site is built with Next.js and a modern, professional design system.
      </p>
      <a href="/about/projects" className="inline-block">
        <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg shadow-lg text-lg font-semibold hover:bg-accent hover:text-accent-foreground transition-all">
          View Projects
        </button>
      </a>
    </div>
  );
}