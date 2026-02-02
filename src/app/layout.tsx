import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "First Project",
  description: "Website with Countries information",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900 font-sans">
        <header>
        <main className="bg-slate-800 min-h-screen">
          <nav className="bg-slate-900 border-gray-200  text-sm leading-6 font-semibold text-slate-700 dark:text-slate-200 h-12">
            <div className="container mx-auto flex  justify-between px-5 sm:px-0 items-center ">
              <a className="flex bg-indigo-500 shadow-lg hover:shadow-indigo-500/50 px-3 rounded-sm cursor-pointer" href="/">Countries</a>
            </div>
          </nav>
        {children}
        </main></header>
        <footer className="p-4 bg-gray-100 text-center">© 2025</footer>
      </body>
    </html>
  );
}