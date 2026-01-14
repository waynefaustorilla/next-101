import React from "react";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const Page: React.FunctionComponent<PageProps> = async ({ params }) => {
  const { slug } = await params;

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-6 text-primary">{slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</h1>
      <p className="text-lg text-muted-foreground max-w-2xl mb-4">
        This is a blog post page. Content for <span className="font-semibold text-primary">{slug}</span> will appear here.
      </p>
    </div>
  );
};

export default Page;