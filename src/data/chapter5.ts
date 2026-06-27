export interface StakeholderNode {
  id: string;
  label: string;
  labelEn: string;
  responsibilities: string[];
  angle: number;
  distance: number;
}

export interface OutcomeNode {
  id: string;
  label: string;
  y: number;
}

export const COO_RESPONSIBILITIES = [
  "运营",
  "策展",
  "协调",
  "治理",
  "冲突管理",
  "品牌",
  "招商",
  "社区活动",
  "公共实践",
];

export const STAKEHOLDERS: StakeholderNode[] = [
  {
    id: "government",
    label: "政府",
    labelEn: "Government",
    responsibilities: ["制度", "公共资金", "公共资源"],
    angle: -90,
    distance: 220,
  },
  {
    id: "soe",
    label: "国企",
    labelEn: "State-owned Enterprise",
    responsibilities: ["长期持有", "城市更新投资", "精神性建筑投资"],
    angle: -45,
    distance: 240,
  },
  {
    id: "residents",
    label: "居民",
    labelEn: "Residents",
    responsibilities: ["社区自治", "社区活动", "社区议事"],
    angle: 0,
    distance: 230,
  },
  {
    id: "businesses",
    label: "商户",
    labelEn: "Businesses",
    responsibilities: ["商业生态", "日常服务", "社区就业"],
    angle: 45,
    distance: 220,
  },
  {
    id: "artists",
    label: "艺术家",
    labelEn: "Artists",
    responsibilities: ["驻地创作", "公共艺术", "戏剧", "音乐"],
    angle: 90,
    distance: 240,
  },
  {
    id: "schools",
    label: "学校",
    labelEn: "Schools",
    responsibilities: ["教育", "志愿活动", "社区课程"],
    angle: 135,
    distance: 230,
  },
  {
    id: "ngos",
    label: "NGO",
    labelEn: "NGOs",
    responsibilities: ["社会服务", "社区倡导", "文化项目"],
    angle: 180,
    distance: 220,
  },
  {
    id: "visitors",
    label: "游客",
    labelEn: "Visitors",
    responsibilities: ["增量消费", "城市传播"],
    angle: -135,
    distance: 230,
  },
];

export const OUTCOMES: OutcomeNode[] = [
  { id: "encounters", label: "Repeated Encounters", y: 0 },
  { id: "belonging", label: "Belonging", y: 80 },
  { id: "public-life", label: "Public Life", y: 160 },
  { id: "vitality", label: "City Vitality", y: 240 },
];

export function polarToCartesian(angleDeg: number, distance: number, cx = 0, cy = 0) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + Math.cos(rad) * distance,
    y: cy + Math.sin(rad) * distance,
  };
}
