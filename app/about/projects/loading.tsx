import React from "react";
import { Spinner } from "@/components/ui/spinner";

const Loading: React.FunctionComponent = async () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh]">
      <Spinner className="size-10 text-primary mb-4" />

      <span className="text-lg text-muted-foreground font-medium">Loading...</span>
    </div>
  );
};

export default Loading;