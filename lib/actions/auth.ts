"use server";


import { client } from "../supabase/server";
import bcrypt from "bcryptjs";

export const login = async (formData) => {
  const { username, password } = formData;

  const { data, error } = await client.auth.signInWithOtp({
    email: username,
    options: {
      shouldCreateUser: true,
    }
  });

  if (error) {
    return { isError: true, message: error.message };
  }

  return { message: "Login successful", user: data.user };
};

export const signup = async (formData) => {
  const { email, password, firstname, middlename, lastname, username } = formData;
  // Hash the password before storing
  const hashedPassword = await bcrypt.hash(password, 10);
  const { data, error } = await client.auth.signUp({
    email,
    password,
  });
  if (error) {
    return { isError: true, message: error.message };
  }
  // Insert into users table if user was created
  const user = data.user;
  if (user && user.id) {
    const { error: userError } = await client.from("users").insert([
      {
        auth_id: user.id,
        firstname,
        middlename,
        lastname,
        username,
        email,
        password: hashedPassword,
      },
    ]);
    if (userError) {
      return { isError: true, message: userError.message };
    }
  }
  return { message: "Signup successful", user };
};