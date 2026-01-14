import React, { ChangeEvent } from "react";
import { login } from "@/lib/actions/auth";
import LoginForm from "@/components/features/login-form/form";

const Page: React.FunctionComponent = () => {
  return (
    <section className={"flex items-center justify-center min-h-screen"}>
      <LoginForm />
    </section>
  );
};

export default Page;