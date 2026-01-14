"use client";

import React from "react";
import * as Card from "@/components/ui/card";
import * as Input from "@/components/ui/input";
import * as Button from "@/components/ui/button";
import * as Alert from "@/components/ui/alert";
import { useForm } from "react-hook-form";
import { signup } from "@/lib/actions/auth";

const SignupForm: React.FC = () => {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const [signupError, setSignupError] = React.useState<string | null>(null);
  const [signupSuccess, setSignupSuccess] = React.useState<string | null>(null);

  const onSubmit = async (data: any) => {
    setSignupError(null);
    setSignupSuccess(null);
    if (data.password !== data.repeatPassword) {
      setSignupError("Passwords do not match");
      return;
    }
    const result = await signup(data);
    if (result.isError) {
      setSignupError(result.message);
    } else {
      setSignupSuccess("Signup successful! Please check your email to confirm your account.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card.Card className={"w-96"}>
        <Card.CardHeader className={"gap-0 h-12"}>
          <Card.CardTitle className={"text-center"}>Sign Up for Socialshare</Card.CardTitle>
        </Card.CardHeader>
        <Card.CardContent className={"h-fit"}>
          {signupSuccess && (
            <Alert.Alert variant="default">
              <Alert.AlertTitle className="text-center">{signupSuccess}</Alert.AlertTitle>
            </Alert.Alert>
          )}
          {signupError && (
            <Alert.Alert variant="destructive">
              <Alert.AlertTitle className="text-center">{signupError}</Alert.AlertTitle>
            </Alert.Alert>
          )}
          <div className="form-group">
            <label htmlFor="firstname">First Name</label>
            <Input.Input placeholder="First Name" type="text" id="firstname" {...register("firstname", { required: "First name is required" })} />
            {errors.firstname && (
              <Alert.Alert>
                <Alert.AlertTitle className="text-center">{errors.firstname.message as string}</Alert.AlertTitle>
              </Alert.Alert>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="middlename">Middle Name</label>
            <Input.Input placeholder="Middle Name" type="text" id="middlename" {...register("middlename")} />
          </div>
          <div className="form-group">
            <label htmlFor="lastname">Last Name</label>
            <Input.Input placeholder="Last Name" type="text" id="lastname" {...register("lastname", { required: "Last name is required" })} />
            {errors.lastname && (
              <Alert.Alert>
                <Alert.AlertTitle className="text-center">{errors.lastname.message as string}</Alert.AlertTitle>
              </Alert.Alert>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <Input.Input placeholder="Username" type="text" id="username" {...register("username", { required: "Username is required" })} />
            {errors.username && (
              <Alert.Alert>
                <Alert.AlertTitle className="text-center">{errors.username.message as string}</Alert.AlertTitle>
              </Alert.Alert>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <Input.Input placeholder="Your Email" type="email" id="email" {...register("email", { required: "Email is required" })} />
            {errors.email && (
              <Alert.Alert>
                <Alert.AlertTitle className="text-center">{errors.email.message as string}</Alert.AlertTitle>
              </Alert.Alert>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <Input.Input placeholder="Your Password" type="password" id="password" {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters" } })} />
            {errors.password && (
              <Alert.Alert>
                <Alert.AlertTitle className="text-center">{errors.password.message as string}</Alert.AlertTitle>
              </Alert.Alert>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="repeatPassword">Repeat Password</label>
            <Input.Input placeholder="Repeat Password" type="password" id="repeatPassword" {...register("repeatPassword", { required: "Please repeat your password" })} />
            {errors.repeatPassword && (
              <Alert.Alert>
                <Alert.AlertTitle className="text-center">{errors.repeatPassword.message as string}</Alert.AlertTitle>
              </Alert.Alert>
            )}
          </div>
        </Card.CardContent>
        <Card.CardFooter className={"grid"}>
          {isSubmitting ? (
            <Button.Button variant="ghost" disabled={true}>Signing up...</Button.Button>
          ) : (
            <Button.Button type="submit" variant="secondary">Sign Up</Button.Button>
          )}
        </Card.CardFooter>
      </Card.Card>
    </form>
  );
};

export default SignupForm;
