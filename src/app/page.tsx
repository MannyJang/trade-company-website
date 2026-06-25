import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductVisual } from "@/components/products/ProductVisual";
import { SectionHeading } from "@/components/SectionHeading";
import {
  advantages,
  companyStats,
  productCategories,
  reasons,
  services,
  tradeProcess,
} from "@/data/site";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(16,185,129,0.35),transparent_28%),radial-gradient(circle_at_82%_10%,rgba(14,165,233,0.28),transparent_30%)]" />
          <Container className="relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="mb-5 inline-flex rounded-md border border-white/20 px-3 py-1 text-sm font-medium text-emerald-200">
                Global Trade · Supply Chain · Product Sourcing
              </p>
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-normal sm:text-6xl">
                连接优质制造与全球市场的现代贸易伙伴
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                国贸通为全球客户提供产品采购、供应链管理、出口交付与商务协同服务，
                让跨境贸易更透明、更可靠、更高效。
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/products"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-emerald-500 px-6 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  查看产品
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center rounded-md border border-white/25 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  获取报价
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-md border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur">
                <div className="grid gap-4 sm:grid-cols-2">
                  {productCategories.map((category) => (
                    <ProductVisual
                      key={category.name}
                      title={category.name}
                      accent={category.accent}
                      Icon={category.icon}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-white py-20">
          <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="About GuomaoTong"
                title="以专业贸易服务，降低跨境采购的不确定性"
                description="国贸通专注于国际贸易、产品采购与供应链执行，帮助进口商、品牌商、渠道商和项目采购客户更高效地连接中国制造资源。"
              />
              <p className="mt-6 leading-8 text-slate-600">
                我们不只提供产品清单，而是从市场定位、产品匹配、供应商筛选、样品确认、质量检验到物流交付进行协同管理。面对跨境采购中的语言、时差、质量、文件和交期问题，国贸通以清晰流程和持续反馈帮助客户减少试错成本。
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {companyStats.map(([value, label]) => (
                <div key={label} className="rounded-md border border-slate-200 bg-slate-50 p-6">
                  <p className="text-3xl font-semibold text-slate-950">{value}</p>
                  <p className="mt-2 text-sm text-slate-600">{label}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-slate-50 py-20">
          <Container>
            <SectionHeading
              eyebrow="Services"
              title="我们的服务"
              description="围绕国际贸易项目的完整链路，为客户提供从前期选品到最终交付的静态官网展示内容，后续可逐步接入真实业务数据。"
              align="center"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map(({ title, description, icon: Icon }) => (
                <article key={title} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                  <Icon className="h-8 w-8 text-emerald-600" />
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-20">
          <Container>
            <SectionHeading
              eyebrow="Advantages"
              title="我们的优势"
              description="从市场响应到产品落地，国贸通以供应链能力、质量管理与跨文化沟通，为客户构建长期贸易竞争力。"
              align="center"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {advantages.map(({ title, description, icon: Icon }) => (
                <article key={title} className="rounded-md border border-slate-200 bg-white p-7 shadow-sm">
                  <Icon className="h-9 w-9 text-emerald-600" />
                  <h3 className="mt-5 text-xl font-semibold text-slate-950">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-slate-50 py-20">
          <Container>
            <SectionHeading
              eyebrow="Trade Process"
              title="贸易流程"
              description="用标准化节点管理跨境采购项目，让客户知道每一步正在发生什么、下一步需要准备什么。"
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {tradeProcess.map((item) => (
                <article key={item.step} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold text-emerald-700">{item.step}</p>
                  <h3 className="mt-4 text-xl font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-20">
          <Container>
            <SectionHeading
              eyebrow="Categories"
              title="产品分类展示"
              description="覆盖工业设备、消费品、电子产品、建材五金等主要贸易品类，可根据目标市场和渠道需求进行选品与定制。"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {productCategories.map((category) => (
                <article key={category.name} className="group">
                  <ProductVisual title={category.name} accent={category.accent} Icon={category.icon} />
                  <h3 className="mt-5 text-xl font-semibold text-slate-950">{category.name}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{category.summary}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-slate-950 py-20 text-white">
          <Container className="grid gap-12 lg:grid-cols-2">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
                Why GuomaoTong
              </p>
              <h2 className="text-3xl font-semibold tracking-normal text-white sm:text-4xl">
                为什么选择国贸通
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                国贸通不仅提供产品，更提供面向长期合作的贸易执行体系，把供应商资源、项目管理和跨文化沟通组合成稳定服务能力。
              </p>
            </div>
            <div className="grid gap-4">
              {reasons.map((reason) => (
                <div key={reason} className="flex gap-4 rounded-md border border-white/10 bg-white/5 p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-emerald-400" />
                  <p className="text-slate-200">{reason}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-emerald-600 py-16 text-slate-950">
          <Container className="grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em]">Inquiry</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal">客户询盘入口</h2>
              <p className="mt-4 max-w-2xl leading-8">
                请告诉我们目标产品、采购数量、目标市场和交付要求。我们会根据需求整理初步方案，作为后续报价和样品沟通的基础。
              </p>
            </div>
            <div className="rounded-md border border-slate-950/10 bg-white/25 p-5">
              <div className="grid gap-3 text-sm font-medium sm:grid-cols-2">
                {["产品类别", "预计数量", "目标国家", "交付时间"].map((item) => (
                  <div key={item} className="rounded-md bg-white/45 px-4 py-3">
                    {item}
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                提交询盘
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
