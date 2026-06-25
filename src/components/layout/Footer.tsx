import Link from "next/link";
import { CircleUserRound, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { navItems } from "@/data/navigation";
import { contact } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-sm font-bold text-slate-950">
              GT
            </span>
            <div>
              <p className="text-lg font-semibold">国贸通 GuomaoTong</p>
              <p className="text-sm text-slate-400">Global trade, made reliable.</p>
            </div>
          </div>
          <p className="mt-5 max-w-md leading-7 text-slate-300">
            专注国际贸易、供应链协同与产品出海服务，帮助全球客户更稳健地连接优质制造资源。
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            Navigation
          </h2>
          <div className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-slate-300 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
            Contact
          </h2>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-emerald-400" />
              {contact.phone}
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-emerald-400" />
              {contact.email}
            </p>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-emerald-400" />
              {contact.address}
            </p>
          </div>
          <div className="mt-6 flex gap-3">
            {[Send, MessageCircle, CircleUserRound].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Social media placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-slate-300 transition hover:border-emerald-400 hover:text-emerald-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-400">
        © 2026 国贸通 GuomaoTong. All rights reserved.
      </div>
    </footer>
  );
}
