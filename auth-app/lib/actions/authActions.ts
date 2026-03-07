"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@/generated/prisma/client";
import { signIn } from "@/lib/auth";
import { AuthError } from "next-auth";

import { SignupFormSchema, FormState } from "@/lib/definitions";
import { createNewUser } from "@/lib/queryDB";
import bcrypt from "bcrypt";

export async function signup(prevState: FormState, formData: FormData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      message: "xxxxxx",
      //errors: z.treeifyError(validatedFields.error),
    };
  }
  const data = validatedFields.data;
  const hashedPassword = await bcrypt.hash(data.password, 10);
  let newUser;
  try {
    newUser = await createNewUser({ ...data, password: hashedPassword });
  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { message: "Email already registered" };
    }
    return { message: "Something went wrong." };
  }
  const r = "o";
  try {
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { message: "Invalid credentials." };
        default:
          return { message: "Something went wrong." };
      }
    }
    throw error;
  }
}
export async function authenticateUserWithCredencials(
  prevState: { message: string } | undefined,
  formData: FormData,
) {
  // Valide signin fields fromData

  const validatedFields = SignupFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!validatedFields.success) {
    return {
      message: "xxxxxx",
      //errors: z.treeifyError(validatedFields.error),
    };
  }
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { message: "Invalid credentials." };
        default:
          return { message: "Something went wrong." };
      }
    }
    return { message: "Invalid credentials." };
  }
}

export const authenticateUserWithGitHub = async (
  prevState: string | undefined,
  formData: FormData,
) => {
  try {
    await signIn("github", { redirectTo: "/dashboard" });
  } catch (error) {
    // Signin can fail for a number of reasons, such as the user
    // not existing, or the user not having the correct role.
    // In some cases, you may want to redirect to a custom error
    if (error instanceof AuthError) {
      return "Something went wrong.";
      //return redirect(`${SIGNIN_ERROR_URL}?error=${error.type}`);
    }

    // Otherwise if a redirects happens Next.js can handle it
    // so you can just re-thrown the error and let Next.js handle it.
    // Docs:
    // https://nextjs.org/docs/app/api-reference/functions/redirect#server-component
    throw error;
  }
};
