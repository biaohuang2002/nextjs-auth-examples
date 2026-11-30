'use client';

import { lusitana } from '@/app/ui/fonts';
import {
  AtSymbolIcon,
  KeyIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '@/app/ui/button';
import { useActionState, startTransition, useLayoutEffect } from 'react';
import { authenticate } from '@/app/lib/actions';
import { useSearchParams } from 'next/navigation';
import { authClient } from "@/auth-client";
import Link from 'next/link';
import { SignInState } from "@/app/lib/definitions";

export default function SignInForm() {
  const searchParams = useSearchParams();
  const callbackURL = searchParams.get('callbackURL') || '/dashboard';
  const initialState: SignInState = { message: null, errors: {} };
  const [state, formAction, isPending] = useActionState(authenticate, initialState);

  function handleReset() {
    startTransition(() => {
      formAction(null); // Pass null to trigger reset
    });
  }

  useLayoutEffect(() => {
    handleReset();
  }, [])

  return (
    <>
      <form action={formAction} className="space-y-3" aria-describedby="form-error">
        <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
          <h1 className={`${lusitana.className} mb-3 text-2xl`}>
            Please sign in to continue.
          </h1>
          <div className="w-full">
            <div className="mt-4">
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
                  aria-describedby="email-error"
                />
                <AtSymbolIcon
                  className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
              </div>
              <div id="email-error" aria-live="polite" aria-atomic="true">
                {state?.errors?.email && <p className="mt-2 text-sm text-red-500">{state.errors.email}</p>}
              </div>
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
                  minLength={6}
                  aria-describedby="password-error"
                />
                <KeyIcon
                  className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
              </div>
              <div id="password-error" aria-live="polite" aria-atomic="true">
                {state?.errors?.password && (
                  <div>
                    <p className="mt-2 text-sm text-red-500">Password must:</p>
                    <ul className="mt-2 text-sm text-red-500">
                      {state.errors.password.map((error: string) => (
                        <li key={error}>- {error}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <fieldset>
              <legend></legend>
              <div className="px-[14px] py-3">
                <input type="checkbox" id="remember-me" name="remember-me" />
                <label className="mb-3 mt-5 text-xs font-medium text-gray-900 align-text-top" htmlFor="remember-me">Remember
                  me</label>
              </div>
            </fieldset>

          </div>

          <input type="hidden" name="callbackURL" value={callbackURL} />
          <Button className="mt-4 w-full" aria-disabled={isPending}>
            Sign in <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
          </Button>
          <div>
            <div
              id="form-error"
              className="flex h-8 items-end space-x-1"
              aria-live="polite"
              aria-atomic="true"
            >
              {state?.message && state.message.length && (
                <>
                  <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
                  <p className="mt-2 text-sm text-red-500" key={state.message}>
                    {state.message}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </form>
      <div>
        <Link href="/sign-up"
              className="rounded-lg bg-blue-500 px-2 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-400">
          <span>Sign up</span>
        </Link>
      </div>
      <Button onClick={async () => {
        await authClient.signIn.social({
          provider: "github",
          callbackURL: callbackURL,
          fetchOptions: {
            query: searchParams,
          },
        });
      }}
              aria-label="Sign in with GitHub"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1.2em"
          height="1.2em"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"
          ></path>
        </svg>
        <span className="hidden sm:inline">GitHub</span>
      </Button>
    </>
  );
}