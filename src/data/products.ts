import type { Product } from "@/types";

export const products: Product[] = [
  {
    name: "智能仓储分拣设备",
    category: "工业设备",
    description: "适用于海外仓、制造工厂与物流中心的模块化分拣解决方案。",
    specs: ["模块化部署", "支持定制", "出口包装"],
    accent: "from-sky-600 to-teal-500",
  },
  {
    name: "商用包装机",
    category: "工业设备",
    description: "适用于食品、日化和轻工业产品的半自动包装设备，可按产线需求选型。",
    specs: ["电压可选", "产能占位", "售后配件"],
    accent: "from-cyan-700 to-blue-400",
  },
  {
    name: "家居清洁用品套装",
    category: "消费品",
    description: "面向超市、品牌渠道与电商平台的高性价比家庭清洁系列。",
    specs: ["多规格组合", "私标包装", "稳定供货"],
    accent: "from-rose-500 to-amber-400",
  },
  {
    name: "厨房收纳系列",
    category: "消费品",
    description: "覆盖收纳盒、置物架、保鲜容器等日用消费品，适合零售和电商渠道。",
    specs: ["材质占位", "颜色可选", "外箱规格"],
    accent: "from-pink-600 to-yellow-400",
  },
  {
    name: "智能穿戴配件",
    category: "电子产品",
    description: "覆盖表带、保护壳、充电配件等快消电子周边产品。",
    specs: ["快速打样", "多语言包装", "合规资料"],
    accent: "from-indigo-600 to-cyan-500",
  },
  {
    name: "便携储能电源",
    category: "电子产品",
    description: "面向户外、应急和小型商用场景的便携式储能产品，支持多规格方案。",
    specs: ["容量占位", "接口配置", "认证资料"],
    accent: "from-violet-700 to-cyan-400",
  },
  {
    name: "工程五金工具组",
    category: "建材与五金",
    description: "为工程承包、维修渠道和批发客户提供耐用型工具组合。",
    specs: ["批量采购", "耐用材质", "项目配套"],
    accent: "from-stone-600 to-orange-400",
  },
  {
    name: "节能建筑照明",
    category: "建材与五金",
    description: "适用于办公、零售、仓储与公共空间的照明产品线，支持工程配套。",
    specs: ["功率占位", "安装方式", "工程方案"],
    accent: "from-emerald-700 to-lime-400",
  },
];
