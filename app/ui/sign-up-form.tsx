'use client'

import {
  AtSymbolIcon,
  KeyIcon,
  IdentificationIcon, ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { Button } from '@/app/ui/button';
import { signup } from '@/app/lib/actions'
import { startTransition, useActionState, useLayoutEffect } from 'react'
import { lusitana } from "@/app/ui/fonts";
import Link from "next/link";
import { useSearchParams } from 'next/navigation';
import { SignUpState } from '@/app/lib/definitions';

export default function SignUpForm() {
  const searchParams = useSearchParams();
  const callbackURL = searchParams.get('callbackURL') || '/dashboard';
  const initialState: SignUpState = { message: null, errors: {} };
  const [state, formAction, pending] = useActionState(signup, initialState);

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
      <form action={formAction} aria-describedby="form-error">
        <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
          <h1 className={`${lusitana.className} mb-3 text-2xl`}>
            Please sign up to continue.
          </h1>
          <div className="w-full">
            <div className="mt-4">
              <label htmlFor="name" className="mb-3 mt-5 block text-xs font-medium text-gray-900">Name</label>
              <div className="relative">
                <input id="name" name="name" placeholder="Enter your name" aria-describedby="name-error"
                       className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500" />
                <IdentificationIcon
                  className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
              </div>
              <div id="name-error" aria-live="polite" aria-atomic="true">
                {state?.errors?.name && <p className="mt-2 text-sm text-red-500">{state.errors.name}</p>}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="email" className="mb-3 mt-5 block text-xs font-medium text-gray-900">Email</label>
              <div className="relative">
                <input id="email" name="email" placeholder="Enter your email address" aria-describedby="email-error"
                       className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500" />
                <AtSymbolIcon
                  className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
              </div>
              <div id="email-error" aria-live="polite" aria-atomic="true">
                {state?.errors?.email && <p className="mt-2 text-sm text-red-500">{state.errors.email}</p>}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="password" className="mb-3 mt-5 block text-xs font-medium text-gray-900">Password</label>
              <div className="relative">
                <input id="password" name="password" placeholder="Enter password" type="password"
                       aria-describedby="password-error"
                       className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500" />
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
            <div className="mt-4">
              <label htmlFor="password-confirmation" className="mb-3 mt-5 block text-xs font-medium text-gray-900">Password
                confirmation</label>
              <div className="relative">
                <input id="password-confirmation" name="password-confirmation" placeholder="Enter password confirmation"
                       type="password" aria-describedby="password-confirmation-error"
                       className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500" />
                <KeyIcon
                  className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
              </div>
              <div id="password-confirmation-error" aria-live="polite" aria-atomic="true">
                {state?.errors?.passwordConfirmation && (
                  <div>
                    <p className="mt-2 text-sm text-red-500">Password confirmation must:</p>
                    <ul className="mt-2 text-sm text-red-500">
                      {state.errors.passwordConfirmation.map((error: string) => (
                        <li key={error}>- {error}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
          <input type="hidden" name="callbackURL" value={callbackURL} />
          <Button className="mt-4 w-full" aria-disabled={pending}>
            Sign Up <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
          </Button>
          <div className="mt-4">
            <div id="form-error" className="flex h-8 items-end space-x-1" aria-live="polite" aria-atomic="true">
              {state?.message && state?.message.length && (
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
        <Link href="/sign-in"
              className="rounded-lg bg-blue-500 px-2 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-400">
          <span>Sign in</span>
        </Link>
      </div>
    </>
  )
}