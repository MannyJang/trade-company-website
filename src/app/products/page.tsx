import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "产品展示",
  description: "浏览国贸通的国际贸易产品分类与精选产品。",
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <section className="bg-slate-950 py-20 text-white">
          <Container>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Products
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-normal sm:text-5xl">
              面向全球渠道的精选产品方案
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              产品图片当前为占位展示。后续可替换为真实产品图、工厂图或项目案例图。
            </p>
          </Container>
        </section>
        <section className="py-20">
          <Container>
            <SectionHeading
              title="产品卡片"
              description="按照品类、采购场景和市场需求组织产品信息，方便客户快速了解可合作方向。"
            />
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
