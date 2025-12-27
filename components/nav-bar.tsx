"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import {User} from "@prisma/client"
import {logOut} from "@/lib/log-out";
import {ModeToggle} from "@/components/theme-toggle";

interface NavbarProps {
  user: User
}

export default function NavBar({user}: NavbarProps) {
  const router = useRouter()
  const pathname = usePathname()

  const navItems = [
    { href: "/dashboard/clients", label: "Clients" },
    { href: "/dashboard/attendance", label: "Attendance" },
    { href: "/dashboard/attendance/history", label: "History" },
    { href: "/dashboard/enrollments/payments", label: "Payments" },
  ]

  const handleLogout = async () => {
    await logOut()
    router.push("/")
  }

  return (
    <nav className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/dashboard/clients" className="text-xl font-bold text-primary">
              Client Manager
            </Link>
            <div className="flex gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    pathname.startsWith(item.href) ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <ModeToggle />
            <button
              onClick={handleLogout}
              className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
