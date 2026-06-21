"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

export default function ConditionalFooter() {
  const pathname = usePathname();

  // login page pe hide
  if (pathname === "/login") return null;

  return <Footer />;
}