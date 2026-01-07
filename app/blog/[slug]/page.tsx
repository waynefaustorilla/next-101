import React from "react";

type PageProps = {
  params: { slug: string };
};

const Page: React.FunctionComponent<PageProps> = ({ params }) => {
  return (
    <React.Fragment>
      <h1 className={"font-bold text-2xl"}>{`Hello, ${params.slug}`}</h1>
    </React.Fragment>
  );
};

export default Page;