'use server';

import { signInSchema, SignInState, signUpSchema, SignUpState } from '@/app/lib/definitions';
import { auth } from '@/auth';
import { isAPIError } from "better-auth/api";
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { headers } from "next/headers";

export async function authenticate(
  prevState: SignInState | undefined,
  formData: FormData | null,
) {
  if (!formData) {
    return {}
  }
  // Validate form using Zod
  const validatedFields = signInSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password')
  });

  // If form validation fails, return errors early. Otherwise, continue.
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Sign in User.',
    };
  }

  const { email, password } = validatedFields.data;
  const callbackURL = formData.get('callbackURL') as string;
  const rememberMe = !!formData.get('remember-me');

  try {
    await auth.api.signInEmail({
      body: { email, password, rememberMe, callbackURL },
      // asResponse: true // returns a response object instead of data
      headers: await headers()
    });
  } catch (error) {
    if (isAPIError(error)) {
      console.log(error.message, error.status)
      return { message: error.message }
    }

    return { message: 'Database Error: Failed to Sign in User.' };
  }

  // 5. Redirect user
  revalidatePath(callbackURL);
  redirect(callbackURL);
}

export async function signup(state: SignUpState, formData: FormData | null) {
  if (!formData) {
    return {}
  }

  // Validate form fields
  const validatedFields = signUpSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    passwordConfirmation: formData.get('password-confirmation'),
  })

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create User.',
    }
  }

  // Call the provider or db to create a user...
  // 2. Prepare data for insertion into database
  const { name, email, password } = validatedFields.data
  const callbackURL = formData.get('callbackURL') as string;

  try {
    await auth.api.signUpEmail({
      body: { name, email, password, callbackURL },
      // asResponse: true, // returns a response object instead of data
      headers: await headers()
    });
  } catch (error) {
    if (isAPIError(error)) {
      console.log(error.message, error.status)
      return { message: error.message }
    }

    return { message: 'Database Error: Failed to Create User.' };
  }
  // 5. Redirect user
  revalidatePath(callbackURL);
  redirect(callbackURL)
}

export const signOut = async () => {
  try {
    await auth.api.signOut({
      headers: await headers()
    })
  } catch (error) {
    if (isAPIError(error)) {
      console.log(error.message, error.status)
      return { message: error.message }
    }

    return { message: 'Database Error: Failed to Sign out.' };
  }

  // 5. Redirect user
  revalidatePath('/sign-in');
  redirect('/sign-in')
}
