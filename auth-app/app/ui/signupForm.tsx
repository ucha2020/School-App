"use client";
/* Reenter password to be included later*/
import { useActionState } from "react";
import { signup, authenticateUserWithGitHub } from "@/lib/actions/authActions";
import { useSearchParams } from "next/navigation";

export default function SignupForm() {
  const searchParams = useSearchParams();
  const [state, formAction, isPending] = useActionState(signup, undefined);
  const [state_G, formAction_G, isPending_G] = useActionState(
    authenticateUserWithGitHub,
    undefined,
  );

  return (
    <>
      <form action={formAction} className="space-y-3">
        <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
          <h1 className=" mb-3 text-2xl">Create an account to continue.</h1>
          <div className="w-full">
            <div>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" placeholder="Name" />
              {
                //state?.errors?.name && <p>{state.errors.name}</p>
                state?.message && <p>{state?.message}</p>
              }
            </div>

            <div>
              <label
                className="mb-3 mt-5 block text-xs font-medium text-gray-900"
                htmlFor="email"
              >
                Email
              </label>
              <div className="relative">
                <input
                  className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  required
                />
              </div>
              {
                state?.message && <p>{state?.message}</p>
                //state?.errors?.email && <p>{state.errors.email}</p>
              }
            </div>
            <div className="mt-4">
              <label
                className="mb-3 mt-5 block text-xs font-medium text-gray-900"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <input
                  className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  required
                  minLength={6}
                />
              </div>
            </div>
          </div>
          <button disabled={isPending}>
            {isPending ? "Creating..." : "Submit"}
          </button>

          <div
            className="flex h-8 items-end space-x-1"
            aria-live="polite"
            aria-atomic="true"
          >
            {
              state?.message && <p>{state?.message}</p>
              /*{state?.errors?.password && (
              <div>
                <p>Password must:</p>
                <ul>
                  {state.errors.password.map((error) => (
                    <li key={error}>- {error}</li>
                  ))}
                </ul>
              </div>
            )}*/
            }
          </div>
        </div>
      </form>
      <form key="GitHub" action={formAction_G}>
        <button disabled={isPending_G}>
          {isPending ? "Creating..." : "Sign in with GitHub"}
        </button>
        <div
          className="flex h-8 items-end space-x-1"
          aria-live="polite"
          aria-atomic="true"
        >
          {state_G && (
            <>
              <p className="text-sm text-red-500">{state_G}</p>
            </>
          )}
        </div>
      </form>
    </>
  );
}
