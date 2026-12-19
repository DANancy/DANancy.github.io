export type DesktopSection = "overview" | "about" | "work" | "business" | "community" | "fun" | "links" | "contact";

export const projects: { title:string; description:string; tags:string[]; tagsZh?:string[]; tone:string; href?:string; linkLabel?:string; linkLabelZh?:string; secondaryHref?:string; secondaryLinkLabel?:string; secondaryLinkLabelZh?:string; titleZh:string; descriptionZh:string }[] = [
  { title:"Senior Data Engineer · Data Magician", titleZh:"高级数据工程师 · 数据魔法师", description:"I genuinely love what I do. I grew from a Data Analyst into a Senior Data Engineer, carrying my curiosity across the automotive and energy industries through Auto-IT, AGL, Shell Energy, and now SmartestEnergy Australia in renewable energy. Being recognised with Best of 2024 at Shell Energy reinforced the care and energy I bring to my work.\nToday, I turn technology into useful products and work end to end across Retail Operations, IT, Risk, Trading, and Finance to understand the bigger picture and create lasting value.", descriptionZh:"我真心热爱自己的工作。从数据分析师到高级数据工程师，我带着对数据的好奇心跨越汽车与能源行业，先后在 Auto-IT、AGL、Shell Energy 工作，如今在 SmartestEnergy Australia 深耕可再生能源领域。在 Shell Energy 获得 Best of 2024 的认可，也印证了我投入工作中的热情与用心。\n如今，我享受把技术转化为实用产品，并与零售运营、IT、风险、交易和财务等团队开展端到端协作，理解业务全貌并创造长期价值。", tags:["PySpark","SQL","Salesforce","Azure Data Factory","Azure Synapse","AWS","Medallion Architecture","Power BI","Data Pipelines","DevOps","End-to-End Product Delivery","Stakeholder Collaboration"], tagsZh:["PySpark","SQL","Salesforce","Azure Data Factory","Azure Synapse","AWS","奖章式架构","Power BI","数据管道","DevOps","端到端产品交付","利益相关者协作"], tone:"mint", href:"https://www.linkedin.com/in/yangyangcai", linkLabel:"View LinkedIn Profile", linkLabelZh:"查看 LinkedIn 主页" },
];

// Delivery numbers shown on the bootcamp/workshop cards and in the Individual summary. Update here only.
export const practiceStats = {
  bootcampCohorts: 2,
  bootcampUpcoming: 1,
  workshopSessions: 4,
  workshopParticipants: 25,
  workshopRating: "4.45/5",
};

export const independentPractice = [
  {
    title:"Mentoring & Interview Guidance", titleZh:"导师辅导与面试指导",
    role:"Independent Practitioner", roleZh:"独立专业实践",
    description:"Practical mentoring, lecturing, and one-to-one interview guidance that helps people connect technical knowledge with real situations, build confidence, and identify useful next steps.",
    descriptionZh:"通过导师辅导、授课和一对一面试指导，帮助学习者把技术知识与真实场景连接起来，建立信心并找到切实可行的下一步。",
    tags:["Mentoring","Lecturer","1:1 Interview Guidance"], tagsZh:["导师辅导","讲师","一对一面试指导"],
    href:"https://www.linkedin.com/company/u-plus-career/about/", linkLabel:"Visit U Plus Career", linkLabelZh:"访问 U Plus Career",
  },
  {
    title:"AI-Data Engineering Bootcamp", titleZh:"AI 数据工程训练营",
    role:"Founder & Instructor · Independent Practice", roleZh:"创办人与讲师 · 独立专业实践",
    description:"Successfully delivered across two cohorts, this self-designed 12-session (18-hour) bootcamp uses a public dataset to explore the complete data engineering lifecycle, dependable delivery, and practical AI support.",
    descriptionZh:"已成功完成两期。这是一套由我自主设计并授课、共 12 节（18 小时）的训练营，通过公开数据集探索完整的数据工程生命周期、可靠交付与实用 AI 支持。",
    tags:["Data Engineering","Databricks AI","Power BI MCP","Codex"], tagsZh:["数据工程","Databricks AI","Power BI MCP","Codex"],
    href:"https://yangyangcai.me/projects/green-certificate-shortfall-analytics/", linkLabel:"View Portfolio Demo", linkLabelZh:"查看作品集演示",
  },
  {
    title:"Practical AI Workshops", titleZh:"实用 AI 工作坊",
    role:"Workshop Instructor · Professional Service", roleZh:"工作坊讲师 · 专业服务",
    description:"Paid, hands-on AI workshops that turn ideas and everyday information into useful working solutions—delivered across four sessions for 25 participants, with an average rating of 4.45/5.",
    descriptionZh:"通过付费的实用 AI 工作坊，帮助参与者把想法和日常信息转化为可运行的解决方案；目前已开展 4 场，共有 25 位参与者，平均评分为 4.45/5。",
    tags:["AI Workshops","Facilitation","Practical AI","Knowledge Agents"], tagsZh:["AI 工作坊","引导式教学","实用 AI","知识智能体"],
    href:"https://www.makeaipractical.com.au/", linkLabel:"Explore Make AI Practical", linkLabelZh:"了解 Make AI Practical",
  },
];

type VentureQuote = { label: string; labelZh: string; text: string; textZh: string };

export type Venture = {
  id: string;
  title: string;
  titleZh: string;
  role: string;
  roleZh: string;
  description: string;
  descriptionZh: string;
  tags: string[];
  tagsZh: string[];
  href?: string;
  linkLabel?: string;
  linkLabelZh?: string;
  secondaryHref?: string;
  secondaryLinkLabel?: string;
  secondaryLinkLabelZh?: string;
  stage: "launched" | "in-progress"; // launched cards show the "Project launched" pill; both feed the Business summary counts
  cardClass?: string;
  quotes?: VentureQuote[];
};

const partnerFeedback = { label: "Business partner feedback", labelZh: "商业合作伙伴评价" };

// Cards in the Business view. Images live in DesktopPortfolio (ventureImages); a card without one gets a text placeholder.
export const ventures: Venture[] = [
  {
    id: "home-essentials",
    title: "Home Essentials",
    titleZh: "Home Essentials",
    role: "Business Partner · Ecommerce Business",
    roleZh: "商业合作伙伴 · 电商项目",
    description:
      "An ecommerce brand offering curated gifts, home decor, craft supplies and everyday finds. We partner on its business: initiating the partnership and shaping how it works commercially, coordinating project delivery, and developing its digital and data-analysis strategy.",
    descriptionZh:
      "主营精选礼品、家居装饰、手工材料和日常好物的电商品牌。我们围绕 Home Essentials 的业务开展合作：促成并搭建商业合作模式，统筹项目推进，并构思信息化与数据分析策略。",
    tags: ["Ecommerce", "Partnership Development", "Commercial Collaboration", "Project Coordination", "Digital Strategy"],
    tagsZh: ["电子商务", "合作促成", "商业合作", "项目协调", "信息化策略"],
    href: "https://home-essentials.com.au/",
    linkLabel: "Visit Home Essentials",
    linkLabelZh: "访问 Home Essentials",
    secondaryHref: "https://studio.home-essentials.com.au/night-light",
    secondaryLinkLabel: "Create a Custom Night Light",
    secondaryLinkLabelZh: "定制专属小夜灯",
    stage: "launched",
    quotes: [
      { ...partnerFeedback, text: "Consistently professional and highly efficient in moving work forward.", textZh: "专业且高效。" },
    ],
  },
  {
    id: "auraflow",
    stage: "launched",
    cardClass: "auraflow-card",
    title: "AuraFlow",
    titleZh: "AuraFlow",
    role: "Home IoT · Launched",
    roleZh: "家庭 IoT · 已启动",
    description: "A home-focused IoT project bringing hardware and software together. The project has now officially launched.",
    descriptionZh: "一个面向家庭场景、结合软硬件的 IoT 智能项目。项目现已正式启动。",
    tags: ["IoT", "Smart Home", "Hardware & Software", "Project Delivery"],
    tagsZh: ["物联网", "智能家居", "软硬件结合", "项目落地"],
    quotes: [
      {
        label: "AuraFlow Project Manager Feedback",
        labelZh: "AuraFlow 项目经理评价",
        text: "Highly dependable, inspiring immediate trust and a strong sense of collaborative fit.",
        textZh: "就觉得挺靠谱的，也非常有眼缘。",
      },
    ],
  },
  {
    id: "ren-jun",
    stage: "in-progress",
    title: "Ren Jun Jewellery",
    titleZh: "仁君珠宝",
    role: "Business Builder · Pre-launch Startup",
    roleZh: "创业合作伙伴 · 筹备中",
    description:
      "A pre-launch startup bringing AI-enabled management to jewellery retail. The partnership covers its data direction: planning and leading data governance, pipelines, quality and operations, with AI supporting research, brainstorming and report prototyping.",
    descriptionZh:
      "以 AI 赋能珠宝零售经营管理的筹备期创业项目。合作围绕数据方向展开：规划并带领推进数据治理、数据管道、数据质量与运维，并用 AI 辅助调研、头脑风暴和报表原型设计。",
    tags: ["Jewellery Retail", "AI-enabled Operations", "Data Governance", "Data Pipelines", "Data Operations", "Business Building"],
    tagsZh: ["珠宝零售", "AI 赋能经营", "数据治理", "数据管道", "数据运维", "创业共建"],
    quotes: [
      { ...partnerFeedback, text: "A highly proactive, self-directed, and dependable business partner.", textZh: "超级积极，自驱力无敌，超级靠谱的好伙伴。" },
      { ...partnerFeedback, text: "A trusted data specialist who brings exceptional reliability to teamwork and communicates with clarity and ease.", textZh: "数据方面的专家，团队合作靠谱极了，沟通也非常顺畅。" },
    ],
  },
  {
    id: "aoma",
    stage: "in-progress",
    title: "AOMA TECH",
    titleZh: "澳码科技",
    role: "Lead Technology Partner · Startup",
    roleZh: "主要技术服务提供方 · 创业公司",
    description:
      "A startup registered in Xuzhou, China, as Aoma (Xuzhou) Network Courseware Services Co., Ltd., covering software development, IT consulting, IoT and digital technology services, cloud computing, and AI platform consulting.",
    descriptionZh:
      "澳码（徐州）网络课件服务有限公司是一家已在徐州注册的创业公司，业务涵盖软件开发、信息技术咨询、物联网与数字技术服务、云计算及人工智能平台技术咨询。",
    tags: ["Software Development", "IT Consulting", "IoT", "Cloud Computing", "AI Platform Consulting", "Systems Integration"],
    tagsZh: ["软件开发", "信息技术咨询", "物联网", "云计算", "AI 平台咨询", "信息系统集成"],
    quotes: [
      {
        label: "Why we partnered · AOMA",
        labelZh: "合作契机 · 澳码科技",
        text: "We trust your expertise and reliability. You're our main technical partner in building this company.",
        textZh: "信任你们的专业和靠谱，你们是我们建设公司的主要技术伙伴。",
      },
    ],
  },
  {
    id: "ouden",
    title: "OUDEN",
    titleZh: "OUDEN",
    role: "Business Partner · Ecommerce Collaboration",
    roleZh: "商业合作伙伴 · 电商合作",
    description:
      "A fragrance brand built on natural aromatic woods such as agarwood and sandalwood, expressed through incense, essential oils and gift sets. We partner on its online store: optimising the existing Shopify site, setting up servers and third-party integrations, leading SEO/GEO, and trying every reasonable way to grow online sales.",
    descriptionZh:
      "以沉香、檀香等原木香为基底，通过线香、精油和礼盒等产品表达的香氛品牌。我们围绕 OUDEN 的线上电商业务开展合作：优化现有 Shopify 网站，搭建必要的服务器与第三方接入，负责 SEO/GEO 优化，并为线上销售做一切合理尝试。",
    tags: ["Ecommerce", "Shopify", "SEO / GEO", "Third-party Integrations", "Online Growth"],
    tagsZh: ["电子商务", "Shopify", "SEO / GEO", "第三方接入", "线上增长"],
    stage: "launched",
    quotes: [
      {
        label: "Why we partnered · OUDEN",
        labelZh: "合作契机 · OUDEN 品牌方",
        text: "Your conscientious work earned my trust, and on that trust I hope to explore new business with you and work together long-term, focused on results.",
        textZh: "因看到你认真的工作态度而产生信任，基于信任希望和你们共同探索新的事业，并且以结果为导向长期合作。",
      },
    ],
  },
];

// Potential opportunities shown under "5 Projects" (not yet certain): not cards and not counted in it.
// A number only, no names; a project gets a card once signed or launched.
export const businessOpportunities = 5;

// FAQ shown in the Business view; also emitted as FAQPage JSON-LD on /business/ and /zh-hans/business/.
export const businessFaq = [
  {
    q: "What kinds of businesses do you work on?",
    qZh: "你参与哪些类型的商业项目？",
    a: "Launched projects such as the Home Essentials online store, the AuraFlow home IoT project and the OUDEN ecommerce partnership, and startups such as Ren Jun Jewellery and AOMA TECH.",
    aZh: "包括已启动的项目（如 Home Essentials 电商、AuraFlow 家庭 IoT 项目和 OUDEN 电商合作），以及创业项目（如仁君珠宝和澳码科技）。",
  },
  {
    q: "What do you usually bring to a partnership?",
    qZh: "你在合作中通常负责什么？",
    a: "It depends on the project: data direction and governance, technical services and software delivery, ecommerce and digital strategy, SEO/GEO, and project coordination.",
    aZh: "视项目而定：数据方向与治理、技术服务与软件交付、电商与信息化策略、SEO/GEO 优化，以及项目协调。",
  },
  {
    q: "How can I propose a business collaboration?",
    qZh: "如何提出商业合作？",
    a: "Use the interest form on this page and choose \"Build something together\", or contact Yangyang through LinkedIn or email. Share the idea and the outcome you are looking for.",
    aZh: "可以使用本页的意向登记表并选择“一起合作做项目”，或通过 LinkedIn 和电子邮件联系阳阳。请说明你的想法和希望实现的结果。",
  },
];

// The event on the Community event card. For a new event, update these fields along with the poster;
// labels switch from "upcoming" to "latest" automatically once the day is over (Melbourne time).
// registerUrl is optional: leave it out when sign-up happens elsewhere (e.g. the WeChat QR on the poster).
export const mapEvent: { date:string; name:string; nameZh:string; registerUrl?:string } = {
  date:"2026-12-09",
  name:"MAP Muse Session: Real-world Muse Use Cases",
  nameZh:"MAP Muse 专场：Muse 使用场景分享",
};

export function isEventPast(date: string, now: number) {
  return now > Date.parse(`${date}T23:59:59+10:00`);
}

// Home-page button to the Community event card; set to null to hide it.
export const eventShortcut: { anchor:string; upcoming:{ label:string; labelZh:string }; past:{ label:string; labelZh:string } } | null = {
  anchor:"next-map-event",
  upcoming:{ label:"Upcoming event", labelZh:"近期活动" },
  past:{ label:"Latest event", labelZh:"最新活动" },
};

// "New" badge on one home-page section tile, shown until the end of `until` (Melbourne time); null for none.
export const navNewBadge: { section: Exclude<DesktopSection, "overview">; until: string } | null = { section: "business", until: "2027-01-18" };

export const navigation: { id:Exclude<DesktopSection,"overview">; label:string; labelZh:string; tone:string }[] = [
  {id:"about",label:"About",labelZh:"关于我",tone:"mint"},{id:"work",label:"Work",labelZh:"工作",tone:"amber"},{id:"business",label:"Business",labelZh:"业务与创业",tone:"pink"},{id:"community",label:"Community",labelZh:"社区",tone:"cyan"},
  {id:"fun",label:"Just for fun",labelZh:"兴趣",tone:"yellow"},{id:"links",label:"Connect",labelZh:"联系与链接",tone:"purple"},
];





