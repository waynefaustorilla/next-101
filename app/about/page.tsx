import React from "react";

const Page: React.FunctionComponent = () => {
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-6 text-primary">About Me</h1>
      <p className="text-lg text-muted-foreground max-w-2xl mb-4">
        Hi, I'm Wayne. Welcome to my professional portfolio built with Next.js. Here you'll find my latest projects, blog posts, and more about my journey as a developer.
      </p>
    </div>
  );
};

export default Page;