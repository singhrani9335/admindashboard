"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function ConditionalNavbar() {
  const pathname = usePathname();

  // ❌ login page pe navbar hide
  if (pathname === "/login") return null;

  return <Navbar />;
}