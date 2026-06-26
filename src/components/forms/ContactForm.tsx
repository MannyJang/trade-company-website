"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import type { ContactFormPayload } from "@/types";
import { productCategories } from "@/data/site";
import { getSupabaseClient } from "@/lib/supabase/client";

const inputClass =
  "h-12 rounded-md border border-slate-200 bg-white px-4 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

export function ContactForm() {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload: ContactFormPayload = {
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      country: String(formData.get("country") ?? "").trim(),
      product: (formData.get("product") ?? "") as ContactFormPayload["product"],
      quantity: String(formData.get("quantity") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.from("inquiries").insert({
        name: payload.name,
        company: payload.company || null,
        email: payload.email,
        phone: payload.phone || null,
        country: payload.country || null,
        product: payload.product || null,
        quantity: payload.quantity || null,
        message: payload.message,
      });

      if (error) {
        throw error;
      }

      form.reset();
      setSuccessMessage("询盘提交成功，我们会尽快联系您。");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "提交失败，请稍后重试。");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="rounded-md border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8"
      onSubmit={handleSubmit}
    >
      {successMessage ? (
        <div className="mb-6 rounded-md border border-emerald-200 bg-emerald-50 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <CheckCircle2 className="h-5 w-5" />
            {successMessage}
          </p>
        </div>
      ) : null}

      {errorMessage ? (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-red-800">
            <AlertCircle className="h-5 w-5" />
            {errorMessage}
          </p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          姓名
          <input className={inputClass} name="name" placeholder="您的姓名" required type="text" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          公司名称
          <input className={inputClass} name="company" placeholder="公司或组织名称" type="text" />
        </label>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          邮箱
          <input className={inputClass} name="email" placeholder="name@company.com" required type="email" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          电话
          <input className={inputClass} name="phone" placeholder="+86 138 0000 0000" type="tel" />
        </label>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          国家
          <input className={inputClass} name="country" placeholder="例如：中国 / Korea / USA" type="text" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          感兴趣产品
          <select className={inputClass} defaultValue="" name="product">
            <option disabled value="">
              请选择产品分类
            </option>
            {productCategories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
        预计采购数量
        <input
          className={inputClass}
          name="quantity"
          placeholder="例如：500 件 / 1 个柜 / 长期采购"
          type="text"
        />
      </label>

      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
        留言
        <textarea
          className="min-h-36 rounded-md border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          name="message"
          placeholder="请描述产品品类、数量、目标市场、交付要求或其他合作需求"
          required
        />
      </label>

      <button
        className="mt-6 h-12 w-full rounded-md bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "提交中..." : "提交咨询"}
      </button>
    </form>
  );
}
