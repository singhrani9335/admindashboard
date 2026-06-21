import type { Metadata } from "next";
import "./globals.css";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ConditionalNavbar from "@/components/layout/ConditionalNavbar";
import ConditionalFooter from "@/components/layout/ConditionalFooter";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Frontend Admin Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 dark:bg-slate-950 text-slate-900 dark:text-white">

        <AuthProvider>
          <ThemeProvider>

            {/* FULL PAGE */}
            <div className="flex flex-col min-h-screen">

              {/* NAVBAR */}
              <ConditionalNavbar />

              {/* MIDDLE AREA (SIDEBAR + CONTENT) */}
              <div className="flex flex-1">

                {/* SIDEBAR */}
                <aside className="w-64">
                  <Sidebar />
                </aside>

                {/* MAIN CONTENT */}
                <main className="flex-1 flex flex-col p-4 md:p-6 space-y-6">

                  <Header />

                  {children}

                </main>

              </div>

              {/* FOOTER (FULL WIDTH BOTTOM) */}
              <footer className="w-full border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                <ConditionalFooter />
              </footer>

            </div>

          </ThemeProvider>
        </AuthProvider>

      </body>
    </html>
  );
}