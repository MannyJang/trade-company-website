import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "联系我们",
  description: "联系国贸通，咨询国际贸易、产品采购与供应链服务。",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <section className="py-20">
          <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="max-w-3xl">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                  Contact
                </p>
                <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
                  告诉我们你的采购计划
                </h1>
                <p className="mt-5 text-lg leading-8 text-slate-600">
                  请留下基本需求，当前表单为静态展示。后续接入 Supabase 后，可将表单提交保存到数据库或触发邮件通知。
                </p>
              </div>
              <div className="mt-10 grid gap-4">
                <p className="flex items-center gap-4 rounded-md border border-slate-200 p-5">
                  <Phone className="h-5 w-5 text-emerald-600" />
                  {contact.phone}
                </p>
                <p className="flex items-center gap-4 rounded-md border border-slate-200 p-5">
                  <Mail className="h-5 w-5 text-emerald-600" />
                  {contact.email}
                </p>
                <p className="flex items-start gap-4 rounded-md border border-slate-200 p-5">
                  <MapPin className="mt-0.5 h-5 w-5 text-emerald-600" />
                  {contact.address}
                </p>
              </div>
            </div>

            <ContactForm />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
