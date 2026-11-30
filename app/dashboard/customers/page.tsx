import { auth } from "@/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const instant = false

export default async function Page() {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({
    headers: requestHeaders
  })

  if (!session) {
    redirect("/sign-in")
  }

  return (
    <>
      <h1>Welcome {session.user.name}</h1>
      <p>Customers Page</p>
    </>
  )
}