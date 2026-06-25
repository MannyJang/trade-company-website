import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutHighlights, coreAdvantages, regions, values } from "@/data/site";

export const metadata: Metadata = {
  title: "关于我们",
  description: "了解国贸通的公司简介、使命、愿景与价值观。",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-white py-20">
          <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                About Us
              </p>
              <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
                国贸通是一家面向全球市场的现代化贸易服务公司
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                我们服务进口商、品牌商、渠道商与项目采购客户，围绕产品开发、供应商管理、订单跟进、质量检验和国际物流提供一体化协同。
              </p>
              <p className="mt-5 leading-8 text-slate-600">
                国贸通重视长期合作关系，关注客户所在市场的产品定位、合规要求、渠道节奏与交付稳定性。我们希望通过清晰沟通和可追踪流程，让客户在跨境采购中获得更确定的结果。
              </p>
            </div>
            <div className="rounded-md bg-slate-950 p-8 text-white">
              <p className="text-2xl font-semibold leading-10">
                我们相信，优秀的贸易服务不仅是找到产品，更是把信息、质量、交付和信任稳定连接起来。
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {["诚信透明", "专业执行", "长期共赢"].map((item) => (
                  <div key={item} className="rounded-md border border-white/10 bg-white/5 p-4 text-center">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-slate-50 py-20">
          <Container>
            <SectionHeading
              eyebrow="Company Profile"
              title="公司简介"
              description="围绕客户真实采购场景，国贸通将产品资源、供应商管理、质量控制和国际物流整合成可执行的贸易服务。"
              align="center"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {aboutHighlights.map(({ title, description, icon: Icon }) => (
                <article key={title} className="rounded-md border border-slate-200 bg-white p-7 shadow-sm">
                  <Icon className="h-9 w-9 text-emerald-600" />
                  <h2 className="mt-5 text-xl font-semibold text-slate-950">{title}</h2>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-20">
          <Container>
            <SectionHeading
              eyebrow="Principles"
              title="使命、愿景与价值观"
              description="这些原则决定了我们如何选择供应商、服务客户以及推进每一次跨境合作。"
              align="center"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {values.map(({ title, description, icon: Icon }) => (
                <article key={title} className="rounded-md border border-slate-200 bg-white p-7 shadow-sm">
                  <Icon className="h-9 w-9 text-emerald-600" />
                  <h2 className="mt-5 text-xl font-semibold text-slate-950">{title}</h2>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-slate-50 py-20">
          <Container>
            <SectionHeading
              eyebrow="Core Strengths"
              title="核心优势"
              description="以供应链资源为基础，以项目管理为抓手，以长期交付质量建立客户信任。"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {coreAdvantages.map(({ title, description, icon: Icon }) => (
                <article key={title} className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
                  <Icon className="h-8 w-8 text-emerald-600" />
                  <h2 className="mt-5 text-lg font-semibold text-slate-950">{title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-20">
          <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow="Markets"
              title="服务国家与地区"
              description="当前为官网静态展示内容，后续可按实际业务数据扩展成国家案例、客户行业和出口记录。"
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {regions.map((region) => (
                <div
                  key={region}
                  className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700"
                >
                  {region}
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
