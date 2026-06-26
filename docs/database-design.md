# 国贸通官网 V2.0 数据库设计

本文档用于规划后续 Supabase 客户询盘功能。当前阶段只做数据库设计和项目准备，不执行 SQL，不连接 Supabase。

## inquiries 表

`inquiries` 用于保存官网联系表单提交的客户询盘。它是后续客户跟进、后台管理、邮件通知和销售转化统计的核心数据表。

| 字段 | 类型 | 必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | `uuid` | 是 | `gen_random_uuid()` | 询盘唯一标识，作为主键，便于后台详情页、邮件通知和后续关联其他表。 |
| `name` | `text` | 是 | 无 | 客户姓名，用于销售或客服跟进时称呼客户。 |
| `company` | `text` | 否 | 无 | 公司名称，可用于判断客户类型、采购规模和 B2B 跟进优先级。 |
| `email` | `text` | 是 | 无 | 客户邮箱，是回复询盘和发送报价资料的主要联系方式。 |
| `phone` | `text` | 否 | 无 | 客户电话，便于后续电话、WhatsApp、KakaoTalk 等方式联系。 |
| `country` | `text` | 否 | 无 | 客户所在国家或目标市场，用于判断物流、认证、语言和贸易条款要求。 |
| `product` | `text` | 否 | 无 | 客户感兴趣的产品或产品分类，用于初步分配供应链资源。 |
| `quantity` | `text` | 否 | 无 | 预计采购数量。先使用 `text`，便于保存 “500 件”、“1 个柜”、“长期采购” 等非标准输入。 |
| `message` | `text` | 是 | 无 | 客户留言，保存具体需求、规格、交期、包装、认证或其他合作说明。 |
| `status` | `text` | 是 | `new` | 跟进状态，用于后台筛选和销售流程管理。 |
| `source` | `text` | 是 | `website` | 询盘来源，默认官网。后续可扩展为 `landing_page`、`campaign`、`admin_import` 等。 |
| `created_at` | `timestamptz` | 是 | `now()` | 询盘创建时间，由数据库自动生成，用于排序和统计。 |
| `updated_at` | `timestamptz` | 是 | `now()` | 询盘最后更新时间，由触发器自动维护，用于后台跟进记录判断。 |

## status 可选值

| 值 | 说明 |
| --- | --- |
| `new` | 新询盘，客户刚提交，还未处理。 |
| `contacted` | 已联系，团队已经通过邮件、电话或其他方式联系客户。 |
| `quoted` | 已报价，已经发送报价、产品方案或样品方案。 |
| `won` | 已成交，询盘成功转化为订单或合作。 |
| `lost` | 已流失，客户不再跟进或暂时无合作机会。 |

## Supabase SQL 建表语句

以下 SQL 计划在 Supabase SQL Editor 中执行。当前阶段不要执行。

```sql
create extension if not exists pgcrypto;

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text not null,
  phone text,
  country text,
  product text,
  quantity text,
  message text not null,
  status text not null default 'new',
  source text not null default 'website',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint inquiries_status_check check (
    status in ('new', 'contacted', 'quoted', 'won', 'lost')
  ),
  constraint inquiries_email_check check (
    position('@' in email) > 1
  )
);

create index if not exists inquiries_created_at_idx
  on public.inquiries (created_at desc);

create index if not exists inquiries_status_idx
  on public.inquiries (status);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists inquiries_set_updated_at on public.inquiries;

create trigger inquiries_set_updated_at
before update on public.inquiries
for each row
execute function public.set_updated_at();

alter table public.inquiries enable row level security;

create policy "Allow anonymous website inquiry submissions"
on public.inquiries
for insert
to anon
with check (
  status = 'new'
  and source = 'website'
);
```

## RLS 策略说明

- 已启用 Row Level Security。
- 匿名用户只允许 `insert`，用于官网表单提交询盘。
- 暂时不开放匿名用户 `select` 查询策略，因此外部访客不能读取询盘数据。
- 后续开发后台时，应新增仅管理员可读取和更新询盘的策略，并配合认证权限使用。

## 后续开发建议

1. 在 Supabase 创建项目后，复制本文档中的 SQL 到 SQL Editor 执行。
2. 根据 Supabase 生成的数据库类型，更新 `src/types` 或生成专用 database types。
3. 在 `src/lib/supabase/server.ts` 中添加 Supabase server client 的懒初始化。
4. 将 `ContactForm` 改为调用 Server Action 或 Route Handler 提交数据。
5. 在 `src/lib/email/` 中添加询盘通知邮件逻辑。
