import type React from "react"
import NavBar from "@/components/nav-bar";
import {getCurrentUser} from "@/lib/get-current-user";
import {redirect} from "next/navigation";

export default async function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode
}>) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/')
  }
  return (
    <>
      <NavBar user={user} />
      {children}
    </>
  )
}
