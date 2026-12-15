"use client"

import { ReactNode } from "react"
import { usePathname } from "next/navigation"
import SideBar from "./SideBar"
const baseRoutes=["/login"]
export default function AppShell({children}:{children :ReactNode}) {
  const pathName = usePathname()
  if (baseRoutes.includes(pathName)) {
   return <>{children}</>

  }
  return (
    <div className="flex min-h-screen flex-row">
    <SideBar/>
      <div className="min-w-0 flex-1 p-4 bg-bg"> {children}</div>
    </div>
  )
}
