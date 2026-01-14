"use client";

import React from "react";
import * as Card from "@/components/ui/card";
import * as Input from "@/components/ui/input";
import * as Button from "@/components/ui/button";
import { useForm, useFormState } from "react-hook-form";
import { login } from "@/lib/actions/auth";
import * as Alert from "@/components/ui/alert";
import { AlertDescription } from "@/components/ui/alert";

const Form: React.FunctionComponent = () => {
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm();
  const [authError, setAuthError] = React.useState<string | null>(null);
  const [infoMessage, setInfoMessage] = React.useState<string | null>(null);

  const onSubmit = async (data: any) => {
    setAuthError(null);

    const result = await login(data);

    if (result.isError) {
      setAuthError(result.message);
    } else {
      // handle successful login (e.g., redirect)
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card.Card className={"w-96"}>
        <Card.CardHeader className={"gap-0 h-12"}>
          <Card.CardTitle className={"text-center"}>Welcome to Socialshare</Card.CardTitle>
          <Card.CardDescription className={"text-center text-muted"}>
            <small>A typical social media website like it&apos;s 2009.</small>
          </Card.CardDescription>
        </Card.CardHeader>

        <Card.CardContent className={"h-fit"}>
          {infoMessage && (
            <Alert.Alert variant="default">
              <Alert.AlertTitle className="text-center">{infoMessage}</Alert.AlertTitle>
            </Alert.Alert>
          )}
          {authError && (
            <Alert.Alert variant="destructive">
              <Alert.AlertTitle className="text-center">{authError}</Alert.AlertTitle>
            </Alert.Alert>
          )}
          <div className="form-group">
            <label htmlFor={"username"}>Username</label>
            <Input.Input placeholder={"Your Username"} type={"text"} id={"username"} {...register("username", { required: "Username is required" })} />
            {errors.username && (
              <Alert.Alert>
                <Alert.AlertTitle className={"text-center"}>
                  {errors.username.message as string}
                </Alert.AlertTitle>
              </Alert.Alert>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={"password"}>Password</label>
            <Input.Input placeholder={"Your Password"} type={"password"} id={"password"} {...register("password", { required: "Password is required" })} />
            {errors.password && (
              <Alert.Alert>
                <Alert.AlertTitle className={"text-center"}>
                  {errors.password.message as string}
                </Alert.AlertTitle>
              </Alert.Alert>
            )}
          </div>
        </Card.CardContent>

        <Card.CardFooter className={"grid"}>
          {
            isSubmitting ?
              <Button.Button variant={"ghost"} disabled={true}>Logging in to Socialshare</Button.Button>
              :
              <Button.Button type={"submit"} variant={"secondary"}>Login to Socialshare</Button.Button>
          }
        </Card.CardFooter>
      </Card.Card>
    </form>
  );
};

export default Form;