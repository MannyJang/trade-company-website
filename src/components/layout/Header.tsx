"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2, Menu, X } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { languages, navItems } from "@/data/navigation";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-950 text-sm font-bold text-white">
            GT
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-semibold text-slate-950">国贸通</span>
            <span className="block text-xs uppercase text-slate-500">GuomaoTong</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-slate-950 text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Globe2 className="h-4 w-4 text-slate-500" />
          <div className="flex rounded-md border border-slate-200 p-1">
            {languages.map((language) => (
              <button
                key={language}
                className="rounded px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
                type="button"
              >
                {language}
              </button>
            ))}
          </div>
        </div>

        <button
          aria-label="Toggle navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-800 md:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="py-4">
            <nav className="grid gap-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              {languages.map((language) => (
                <button
                  key={language}
                  className="rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700"
                  type="button"
                >
                  {language}
                </button>
              ))}
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
