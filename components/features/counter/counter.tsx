"use client";

import React, { JSX } from "react";

export const Counter: React.FunctionComponent = (): JSX.Element => {
  const [count, setCount] = React.useState<number>(0);

  setTimeout(() => setCount(count + 1), 1000);

  return <div>The count is {count}</div>;
};