/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Send,
  RefreshCw,
  Sliders,
  Database,
  Cpu,
  Layers,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  BookOpen,
  Users,
  CheckCircle2,
  Terminal,
  ArrowRight,
  ChevronRight,
  Coins,
  BarChart3,
  Target,
  LineChart,
  Zap,
  Award,
  AlertTriangle,
  Fingerprint,
  Check,
  Maximize2,
  Minimize2,
  Clock,
  ExternalLink
} from "lucide-react";

// Types corresponding to whitebox business structure
interface Task {
  name: string;
  desc: string;
  result: string;
  log: string;
  duration: number; // millisecond duration
  metricImpact?: {
    tokens?: number;
    confidence?: number;
    fragments?: number;
  };
}

interface Stage {
  id: string;
  title: string;
  desc: string;
  tasks: Task[];
  agentsActive: string[]; // List of active agent IDs during this stage
  themeColor: string; // Tailwind styling class
}

interface Agent {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  desc: string;
  action: string;
  angle: number; // orbit degree (0-360)
}

const AiSimulationTracker: React.FC = () => {
  const [iteration, setIteration] = useState(1024);
  const [pressure, setPressure] = useState(45.2);

  useEffect(() => {
    const timer = setInterval(() => {
      setIteration((prev) => (prev >= 9800 ? 1024 : prev + Math.floor(Math.random() * 850) + 150));
      setPressure((prev) => {
        const next = prev + (Math.random() * 4 - 2);
        return Math.max(30, Math.min(95, Number(next.toFixed(1))));
      });
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mb-2 px-2 py-1 border border-[#00F0FF]/30 bg-[#00F0FF]/5 rounded text-[9px] font-mono flex items-center justify-between select-none animate-pulse">
      <div className="flex items-center gap-1.5 text-[#00F0FF] font-digital">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
        <span>[AI 智能决策沙盒正在运行]</span>
      </div>
      <div className="text-slate-400 font-digital flex gap-3 text-[8.5px]">
        <span>迭代周期: <span className="text-[#00F0FF] font-bold">{iteration}</span>/10,000</span>
        <span>后厨承压临界: <span className="text-amber-500 font-bold">{pressure}%</span></span>
      </div>
    </div>
  );
};

export default function App() {
  // Input parameters (preset as company requirements)
  const [companyName, setCompanyName] = useState("成都川味云享餐饮有限公司");
  const [companyType, setCompanyType] = useState("餐饮 - 川菜馆");
  const [teamSize, setTeamSize] = useState("3人");
  const [region, setRegion] = useState("成都市高新区");
  const [statusText, setStatusText] = useState(
    "月流水5万元，客源持续下降，线上曝光不足，复购率低"
  );
  const [goalText, setGoalText] = useState(
    "请生成一份高质量发展咨询报告，帮助企业识别经营痛点、发现增长机会，并给出三个月可执行方案。"
  );

  // Simulation parameters for Stage 5 (Scenario Sandbox)
  const [plans, setPlans] = useState([
    {
      id: "plan-1",
      name: "三人同行一人免单",
      tag: "爆品引流型",
      insight: "客流拉动力强，但由于川菜毛利结构一般（55%-60%），容易击穿盈亏临界点。",
      expectedGain: "客流量提升 +45%",
      costControl: "限时工作日午间11:30-12:30，阻隔周五晚高毛利主力段",
      risk: "若无连带消费，单次活动毛利率可能降至35%警戒线",
      color: "border-amber-500/20 text-amber-500 bg-amber-500/5",
      score: 74,
    },
    {
      id: "plan-2",
      name: "外卖午餐买一赠一",
      tag: "爆品引流型",
      insight: "可快速提振在线端曝光与曝光权重，但扣除平台抽佣与配送履约成本后极易穿底。",
      expectedGain: "订单量短期激增 +60%",
      costControl: "仅限自配送或高峰前半小时预定，降低高昂的履约配送垫资",
      risk: "易对实体堂食服务产生挤兑并迅速蚕食本来已经稀薄的毛利",
      color: "border-amber-500/20 text-text-amber-500 bg-amber-500/5",
      score: 68,
    },
    {
      id: "plan-3",
      name: "周二特惠半价双人餐",
      tag: "爆品引流型",
      insight: "精准定向补充工作日低谷时段多余产能，但对正常高峰的溢价客源蚕食难以防范。",
      expectedGain: "低谷段上客率实现 +35%",
      costControl: "周二限量供应且不可与其他充值赠送同享，守住非折扣段",
      risk: "极度考验消费者心智，稍有不慎易养成非打折不消费习惯",
      color: "border-amber-500/20 text-amber-500 bg-amber-500/5",
      score: 71,
    },
    {
      id: "plan-4",
      name: "五人就餐赠招牌毛血旺",
      tag: "爆品引流型",
      insight: "对多口写字楼凑单决策拉拽力极强，但大菜赠礼会对人均消费毛利产生较重挤压。",
      expectedGain: "凑单聚餐销售笔数 +30%",
      costControl: "限制堂食桌效且限定单桌单次赠送，不参与非主菜拼单",
      risk: "高峰后厨配重极大压榨3人敏捷效率，容易导致出餐时长预警",
      color: "border-amber-500/20 text-amber-500 bg-amber-500/5",
      score: 76,
    },
    {
      id: "plan-5",
      name: "储值150元当餐免单",
      tag: "稳健锁客型",
      insight: "白领午餐具有高频、就近特征。储值150元可绑定3-4次消费，当期免单亏损平摊至未来翻台中。",
      expectedGain: "复购率预期提升 +180%，吸收充裕运营周转金",
      costControl: "设有限期使用（30天），控制沉淀债务成本",
      risk: "前端操作稍重，需要3人服务团队极富亲和力的现场话术辅导",
      color: "border-cyan-500/20 text-cyan-500 bg-cyan-500/5",
      score: 95,
    },
    {
      id: "plan-6",
      name: "安格斯牛肉无限续",
      tag: "激进对抗型",
      insight: "噱头极强爆款，吸引全城流量，但客单成本指数暴增。川菜馆厨房处理极难流程化。",
      expectedGain: "短期曝光率增幅爆表",
      costControl: "基本无法控制食材损耗，严重透支后续月度毛利",
      risk: "厨房由于仅3人无力支撑大翻盘配菜，易引发严重差评",
      color: "border-rose-500/20 text-rose-500 bg-rose-500/5",
      score: 42,
    },
  ]);

  // General Demo Status
  const [hasContext, setHasContext] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(-1);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(-1);
  const [isStageRunning, setIsStageRunning] = useState(false);
  const [isWorkflowComplete, setIsWorkflowComplete] = useState(false);

  // Digital Cockpit Metrics
  const [tokenCount, setTokenCount] = useState(0);
  const [confidence, setConfidence] = useState(0);
  const [activeAgentsCount, setActiveAgentsCount] = useState(0);
  const [knowledgeFragments, setKnowledgeFragments] = useState(0);
  const [timecode, setTimecode] = useState("00:00:00.00");
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "SYS: System standby. Ready to load client profile."
  ]);

  // Typewriter Report state
  const [printedReport, setPrintedReport] = useState("");
  const [isReportCompiled, setIsReportCompiled] = useState(false);

  // Interactive Selected Element for Focus / Details
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [retrievedItems, setRetrievedItems] = useState<
    { id: string; label: string; hit: boolean; timestamp: string }[]
  >([
    { id: "k1", label: "工作日午餐市场高频低消画像", hit: false, timestamp: "" },
    { id: "k2", label: "外卖平台佣金结构与低扣点爬行链路", hit: false, timestamp: "" },
    { id: "k3", label: "写字楼私域餐饮吃货社群拉活指标", hit: false, timestamp: "" },
    { id: "k4", label: "轻量级快消储值模型与沉淀利率", hit: false, timestamp: "" },
    { id: "k5", label: "社区快餐爆品引流裂变核算表格", hit: false, timestamp: "" },
    { id: "k6", label: "小店经营毛利防穿透计算模型", hit: false, timestamp: "" },
    { id: "k7", label: "三人团队极致物理动线优化法", hit: false, timestamp: "" },
    { id: "k8", label: "3分钟极速出餐标准化配菜工序", hit: false, timestamp: "" },
  ]);

  // Timers ref for safety clearing
  const taskTimerRef = useRef<NodeJS.Timeout | null>(null);
  const reportTimerRef = useRef<NodeJS.Timeout | null>(null);
  const activeLogsEndRef = useRef<HTMLDivElement | null>(null);
  const reportEndRef = useRef<HTMLDivElement | null>(null);
  const sopEndRef = useRef<HTMLDivElement | null>(null);

  // Structure definitions inside App, ensuring stability
  const stages: Stage[] = [
    {
      id: "stage-1",
      title: "01 客户问题输入",
      desc: "企业提交经营痛点与背景指标。Orchestrator 接入上下文，进行信息提取与结构化分类。",
      themeColor: "text-amber-500 border-amber-500/30 shadow-amber-500/5",
      agentsActive: ["orchestrator"],
      tasks: [
        {
          name: "公司基本属性识别",
          desc: "分析餐饮业性质、高新区地缘特征与规模瓶颈",
          result: "分类: 川菜馆 | 物理定位: 成都市高新区(密集写字楼圈) | 规模: 3人超微型店",
          log: "SUCCESS: Company profile extracted. Geo: Chengdu High-Tech Zone. Sector: Casual Dining.",
          duration: 1000,
          metricImpact: { tokens: 12400, confidence: 91, fragments: 0 }
        },
        {
          name: "核心痛点聚类挖掘",
          desc: "扫描并整合客流量下降、复购低与宣传匮乏问题",
          result: "提取三大阻抗: 获客漏斗崩塌、白领复购几乎为零、无线上曝光率",
          log: "IMPACT-ANALYST: Clustering negative variables... Identified: High-friction lunch turnaround, zero branding footprint.",
          duration: 1200,
          metricImpact: { tokens: 28430, confidence: 94, fragments: 2 }
        },
        {
          name: "激活大顾问协作内存",
          desc: "开辟向量空间，把企业背景数据挂载到多Agent公共存根",
          result: "顾问上下文加载率: 100% | 向量化完毕",
          log: "SYS: Context injected to Shared Consultive State. 8 Professional Advisers listening.",
          duration: 800,
          metricImpact: { tokens: 35000, confidence: 97, fragments: 4 }
        }
      ]
    },
    {
      id: "stage-2",
      title: "02 任务拆解与路由",
      desc: "编排引擎（Orchestration Engine）智能拆解主问题，生成 SOP 逻辑，并进行多路路由分发。",
      themeColor: "text-cyan-500 border-cyan-500/30 shadow-cyan-500/5",
      agentsActive: ["orchestrator", "strategic"],
      tasks: [
        {
          name: "企业经营约束建模",
          desc: "根据月流水5万及3人团队极限，剔除大资本营销与高规格翻台方案",
          result: "运营约束边界: 每日就餐上限为 120 人次 | 单品制备耗时不可超 3.5 分钟",
          log: "CONSTRAINT-ENGINE: Strict constraints calculated: Team capacity is ultra-low. High-volume manual dining prioritized.",
          duration: 1100,
          metricImpact: { tokens: 54100, confidence: 98, fragments: 6 }
        },
        {
          name: "生成多维咨询诊断轨道",
          desc: "将咨询报告结构拆解为: 痛点诊断、机会漏斗、行动图谱、财务测算与反馈闭环",
          result: "规划 6 条子分支 | 匹配 8 个专业顾问 Agent",
          log: "ROUTER: Mapping sub-issues to specified specialists: Strategic, Marketing, Financial, Operations, Data.",
          duration: 1000,
          metricImpact: { tokens: 76500, confidence: 98, fragments: 8 }
        },
        {
          name: "SOP 顾问握手就绪",
          desc: "Orchestrator 下达执行计划电报，唤醒多 Agent 并行线程",
          result: "路由握手成功 | 协同计算准备就绪",
          log: "SYS: Thread pooling accomplished. Parallel token window aligned.",
          duration: 700,
          metricImpact: { tokens: 92000, confidence: 98, fragments: 10 }
        }
      ]
    },
    {
      id: "stage-3",
      title: "03 多顾问 Agent 并行分析",
      desc: "战略、营销、财务、运营等各大超级数字顾问全马力全速运转，输出特化领域建议。",
      themeColor: "text-fuchsia-500 border-fuchsia-500/30 shadow-fuchsia-500/5",
      agentsActive: ["strategic", "marketing", "financial", "operations", "data", "industry", "content"],
      tasks: [
        {
          name: "战略顾问: 产品与客群再定位",
          desc: "重组菜品组合，针对写字楼白领做特化心智包围",
          result: "建议：放弃高繁缛冷盘川菜，主推“川香盖饭/小碗菜能量双人工作日套餐”",
          log: "AGENT-STRATEGIC: Formulating high-turnover casual strategy for office white-collars. High density, rapid payment.",
          duration: 1300,
          metricImpact: { tokens: 154000, confidence: 95, fragments: 12 }
        },
        {
          name: "营销与内容顾问: 本地全域引流策略",
          desc: "策划超轻量高爆发朋友圈及抖音地缘裂变",
          result: "方案：推出「办公室白领3人同行，1人免单」，打造写字楼饭搭子爆款网络",
          log: "AGENT-MARKETING: Targeted social virality logic programmed. Social funnel optimization underway.",
          duration: 1400,
          metricImpact: { tokens: 210000, confidence: 93, fragments: 15 }
        },
        {
          name: "运营顾问: 翻台与配送效能调优",
          desc: "针对 3 人团队重配厨房动线，极致精缩订单交付延迟",
          result: "优化方案：主打一锅预配热炒与极速出餐漏斗，确保高峰期高周转率",
          log: "AGENT-OPERATIONS: Peak hour stress-test simulated. Relocated storage for minimum redundant motion.",
          duration: 1200,
          metricImpact: { tokens: 265000, confidence: 95, fragments: 18 }
        },
        {
          name: "财务与数据研究: 经营盈亏模型拟合",
          desc: "深入计算材料成本对盈亏平衡点的影响",
          result: "结论：在充值资金周转下，月销量必须达 1300 单方可跨越绝对盈亏红线",
          log: "AGENT-FINANCIAL: Running cost curves... Determined break-even threshold to be 43 orders/day.",
          duration: 1000,
          metricImpact: { tokens: 320000, confidence: 96, fragments: 20 }
        }
      ]
    },
    {
      id: "stage-4",
      title: "04 知识检索与数据验证",
      desc: "数字顾问通过高维向量调用硕果行业知识图谱、海量经营案例和经典增长方法论，排除幻想谬误。",
      themeColor: "text-blue-500 border-blue-500/30 shadow-blue-500/5",
      agentsActive: ["strategic", "financial", "industry"],
      tasks: [
        {
          name: "高维向量匹配行业案例库",
          desc: "检索高新区或相似产业圈“3人川餐饮爆破复购”增长案例",
          result: "召回相似案例 12 组。证明储值与快速套餐包是拉动小微快消的最佳抓手",
          log: "KNOWLEDGE-RETRIEVER: Query: [casual_dining_small_team_boost]. Received 12 case references from active vectors.",
          duration: 1100,
          metricImpact: { tokens: 354000, confidence: 97, fragments: 26 }
        },
        {
          name: "商业逻辑与毛利指标实证",
          desc: "校验川菜典型香料与核心肉类（猪、牛肉）价格在三大阶梯折扣下的盈亏变动",
          result: "召回餐饮知识碎片 24 条、确认原套餐折扣极限在 7.8 折，低于该折扣则会蚕食纯利润",
          log: "DATA-VERIFIER: Re-calculating raw ingredient pricing data vectors. Margin warning boundary updated.",
          duration: 900,
          metricImpact: { tokens: 398000, confidence: 98, fragments: 32 }
        },
        {
          name: "白领午餐消费力真实性稽核",
          desc: "拉取最新地缘写字楼午间平均快餐消费指数",
          result: "区间确定：18 - 32 元/人。本店能量盖饭方案定价 23.5 元高度适配主流客群",
          log: "SYS: Local geo-index validated of Chengdu software park tier-3 salary profile.",
          duration: 800,
          metricImpact: { tokens: 412000, confidence: 99, fragments: 38 }
        }
      ]
    },
    {
      id: "stage-5",
      title: "05 策略仿真与优化",
      desc: "在策略沙盒（Simulation Sandbox）中虚拟推演三个行动提案，根据博弈与损耗表现，智能进化策略。",
      themeColor: "text-emerald-500 border-emerald-500/30 shadow-emerald-500/5",
      agentsActive: ["strategic", "financial", "operations", "data"],
      tasks: [
        {
          name: "推演三人同行折扣抗拉力",
          desc: "运行一期客流突增与现金负荷博弈推演",
          result: "由于食材可提前标准化储备，毛利率降至 44%，但客流环比激增 45%，总体盈利大幅扩增",
          log: "SANDBOX-ENGINE: Simulating Plan 1 [3_for_2_promo] over 30 days. Steady margin drift detected. Score: 74/100.",
          duration: 1200,
          metricImpact: { tokens: 435000, confidence: 98, fragments: 42 }
        },
        {
          name: "推演充值储值资金归集模型",
          desc: "仿真白领工作日高频复购下的轻储值心智锁模",
          result: "复购心智粘合极强，第15天锁客率高达 65%，沉淀资金彻底充实本期采购流，资金断裂风险降低 80%",
          log: "SANDBOX-ENGINE: Simulating Plan 2 [light_recharge_model]. Customer cohort retention curve perfectly steep. Score: 95/100.",
          duration: 1300,
          metricImpact: { tokens: 472000, confidence: 99, fragments: 45 }
        },
        {
          name: "推演食材超限免费续的极限溃流",
          desc: "运行牛肉等高价原料无限续配博弈推演",
          result: "牛肉耗损激增极易穿透成本底线。同时后厨3人负荷直接熔断，客诉率可能爬升 120%，判定为危险方案",
          log: "SANDBOX-CRITICAL_WARN: Plan 3 simulation failed budget ceilings. Food wastage over 240%. Auto-intercepted and downgraded. Score: 42/100.",
          duration: 1000,
          metricImpact: { tokens: 498000, confidence: 98, fragments: 48 }
        }
      ]
    },
    {
      id: "stage-6",
      title: "06 结论交叉校验",
      desc: "多重代理对决策结论进行内部对齐与交叉盘问。财务与营销握手平衡，消解冲突并优化执行排期。",
      themeColor: "text-violet-500 border-violet-500/30 shadow-violet-500/5",
      agentsActive: ["strategic", "marketing", "financial", "operations", "data", "industry", "content", "hr"],
      tasks: [
        {
          name: "财务与营销矛盾调和协商",
          desc: "营销要求极限低价引爆，财务设定保底净利，开始自适应对齐",
          result: "达成妥协：套餐特惠限制在第一阶段（首月），第二个月转为储值返利，保障净利率维持 22%",
          log: "CROSS-CHECKER: Redundant promotional margins resolved. Balanced compromise negotiated. Variance threshold minimized.",
          duration: 1200,
          metricImpact: { tokens: 531000, confidence: 97, fragments: 52 }
        },
        {
          name: "人效承承载力极限校正",
          desc: "验证 3 人超微型团队对高频订制翻台的单兵负荷",
          result: "优化劳动流：由 1 人负责切配、1 人掌勺、1 人负责线上接单/传菜/安抚，避免运营瘫痪",
          log: "HR-ENGINE: Micro-team capacity verified. Defined precise operational standard operating protocol (SOP) lines.",
          duration: 1000,
          metricImpact: { tokens: 559000, confidence: 98, fragments: 58 }
        },
        {
          name: "顾问会审联合数字签名",
          desc: "全体 8 位专业顾问就落地方案一致性进行最终会签",
          result: "一致性置信评分: 98.7% | 数字指纹生成完毕",
          log: "SYS: General alignment secured. Strategy fingerprint registered. Report compilation unlocked.",
          duration: 900,
          metricImpact: { tokens: 580000, confidence: 98.7, fragments: 60 }
        }
      ]
    },
    {
      id: "stage-7",
      title: "07 报告生成与建议输出",
      desc: "系统将数字顾问们的研讨精髓进行排版拼装，流式输出专业级企业高质量发展咨询报告。",
      themeColor: "text-teal-500 border-teal-500/30 shadow-teal-500/5",
      agentsActive: ["orchestrator", "strategic", "operations", "marketing"],
      tasks: [
        {
          name: "战略底册组装与校验",
          desc: "按专业出版标准，汇编诊断、策略与三个月图谱",
          result: "生成 JSON 全集结构，完成无漏字无损校验",
          log: "REPORT-COMPILER: Assembling multi-agent research logs... Target length: 1,800 tokens summary vector.",
          duration: 1000,
          metricImpact: { tokens: 610000, confidence: 99, fragments: 62 }
        },
        {
          name: "流式分发综合报告摘要",
          desc: "通过打字机效果，高亮投影至汇报终端页面",
          result: "正文开始流式显示 | 触发观众核心视觉捕获",
          log: "SYS: Streaming consulting engine reports. Typewriter daemon active on terminal.",
          duration: 2500, // Slightly longer to allow starting typing animation
          metricImpact: { tokens: 638000, confidence: 99.1, fragments: 65 }
        }
      ]
    },
    {
      id: "stage-8",
      title: "08 持续反馈学习",
      desc: "进入长期合伙人数字孪生形态。不仅完成这一次报告，更持续追踪关键指标、循环纠偏、进化知识图谱。",
      themeColor: "text-red-500 border-red-500/30 shadow-red-500/5",
      agentsActive: ["orchestrator", "data"],
      tasks: [
        {
          name: "长期纠偏与哨兵机制构建",
          desc: "设置客流量、储值比例、现金流周转三大阈值预警",
          result: "AI 哨兵实时后台常开 | 指标异常自动弹窗对话",
          log: "SENTINEL-DAEMON: Target threshold trackers configured. Client telemetry hooked.",
          duration: 1100,
          metricImpact: { tokens: 648000, confidence: 99.4, fragments: 68 }
        },
        {
          name: "反馈闭环与增量图谱喂入",
          desc: "真实世界执行数据汇流，重新对齐神经网络模型",
          result: "成都高新区餐饮生存大盘常态化自我演进 | 永不疲倦的 AI 合伙人激活",
          log: "REINFORCER: Feedbacks mapped. Model hyperparams tuned. White-box loop perfectly executed.",
          duration: 1200,
          metricImpact: { tokens: 660500, confidence: 99.5, fragments: 75 }
        }
      ]
    }
  ];

  const agents: Agent[] = [
    {
      id: "strategic",
      name: "战略顾问 Agent",
      role: "Strategic Advisor",
      specialties: ["商业模式设计", "重组客群定位", "客单价格带策略"],
      desc: "负责企业在餐饮市场中的核心竞争路径与卡位逻辑，破除传统同质化内卷。",
      action: "进行企业定位偏离值分析...",
      angle: 0
    },
    {
      id: "marketing",
      name: "营销顾问 Agent",
      role: "Marketing Advisor",
      specialties: ["获客双向漏斗", "裂变老带新策划", "私域促活矩阵"],
      desc: "负责将客流引导入店，构建从线上曝光到线下消费的无缝闭锁转化路径。",
      action: "测算白领『3人同行』拉新爆发系数...",
      angle: 45
    },
    {
      id: "financial",
      name: "财务顾问 Agent",
      role: "Financial Advisor",
      specialties: ["毛利率防穿透", "轻储值杠杆预算", "周转流动负债预警"],
      desc: "负责守赛道安全红线，严控促销毛利损失，保障周转资金归集效率。",
      action: "计算单餐免单保本折扣阈值...",
      angle: 90
    },
    {
      id: "operations",
      name: "运营顾问 Agent",
      role: "Operations Expert",
      specialties: ["3人小店厨房物理动线", "菜品单件备餐流", "快翻高周转"],
      desc: "解决餐饮最头痛的前后厨履约问题，用极致流程榨干小超微团队极致生产力。",
      action: "运行高峰期3人厨房动态压力测试...",
      angle: 135
    },
    {
      id: "hr",
      name: "人力顾问 Agent",
      role: "HR Expert",
      specialties: ["极微组织职能耦合", "单人多岗穿插机制", "高峰敏捷激励"],
      desc: "梳理3人团队职责划分，建立简易激励闭环以克服工作高峰期的生理抗性。",
      action: "测算掌勺与前厅传菜敏捷交叉效能...",
      angle: 180
    },
    {
      id: "data",
      name: "数据分析 Agent",
      role: "Data Analyst",
      specialties: ["写字楼午间流量透视", "客单留存衰减指数", "营收波动预测"],
      desc: "用数据事实替代感性脑补，拟合最真实的流量与利润趋势波动包络线。",
      action: "拟合成都市高新写字楼午餐习惯曲线...",
      angle: 225
    },
    {
      id: "industry",
      name: "行业研究 Agent",
      role: "Industry Analyst",
      specialties: ["川渝餐饮地理大盘", "快消快餐行业生存率", "竞品策略回溯"],
      desc: "洞悉美团、大众点评及本地街区各餐饮同行的销售大盘及典型增长秘诀。",
      action: "召回高新区400家川湘菜馆生死演化谱...",
      angle: 270
    },
    {
      id: "content",
      name: "内容增长 Agent",
      role: "Content Growth Expert",
      specialties: ["小红书探店卡点文案", "抖音特装引流话术", "社群地推文娱设计"],
      desc: "产出自带传播效应的爆破内容，用零成本的新媒体玩法引燃周边写字楼社群。",
      action: "精炼写字楼『能量能量套餐』裂变海报词...",
      angle: 315
    },
    {
      id: "orchestrator",
      name: "编排大师 Orchestrator",
      role: "Master Coordinator",
      specialties: ["任务拓扑学拆解", "协作仲裁冲突消解", "底牌报告组装"],
      desc: "指挥中心的主脑，负责分配任务轨道、管理多Agent会审，并流式组排最终报告。",
      action: "编排与监视咨询工作流中枢进程...",
      angle: -1 // Centered
    }
  ];

  const finalReportMarkdown = `
========================================
    硕果AI - 专研企业数字咨询报告
《 成都川味云享餐饮有限公司 · 高质量发展路线图 》
========================================

【诊断一：3人川小馆的本质卡位与死局】
1. 流量静默：线上美团、大众点评、抖音渠道长期静止，在数字高新区宛如物理隐形。
2. 客群错配：白领对工作日快餐重在“出餐极速 + 超高性价比”，现有繁缛川餐炒制阻碍了午峰流量。
3. 粘性缺失：没有储值/积分子体系，顾客随吃随走，缺乏绑定复购。

───────────────────────────────────
【核心增长机会：白领高频饭搭子逻辑】
* 职场午间刚需：瞄准高新白领，推出“川味午间盖饭能量套餐”，单点切入，高周转突爆。
* 饭搭子效应：“3人同行1人免单”，在写字楼内部社群自裂变。
* 储值锁客：用当餐限时折扣，锁定未来 3-4 次复购，快速沉淀运营现金流。

───────────────────────────────────
【三个月可执行方案：三阶段滚动执行计划】

🚀 第一个月：公域引流与心智破网
├─ 执行案：上线「3人同行1人免单」爆卡，主攻周边地标写字楼私域社群
├─ 产品调配：精简出4款工作日招牌盖饭（宫保鸡丁、回锅肉等），做到1分钟内装盘
└─ 解决痛点：打破客流量低迷僵局，创造爆翻排队奇景

⏳ 第二个月：储值高复购与资金回正
├─ 执行案：前厅强推「充150元送当餐免单」活动，实现顾客未来4次频次闭锁
├─ 运营保障：创立店小二私域群，周三会员日发红包预约拼桌
└─ 解决痛点：将首月公域流量转为私域沉淀，当期快速募集约3.5万元流动资金

🏆 第三个月：精细履约与常态盈利
├─ 执行案：后厨流程彻底流水线化（切配、调汁、速炒标准化），达到3分钟绝对出餐
├─ 外卖补充：在半径500米内，推出白领拼单免外送费福利
└─ 解决痛点：在3人极限编制下，达到日销120单的最大物理出单量

───────────────────────────────────
【财务盈亏平衡测算图】
- 预计客单价：￥23.50 | 综合毛利率：52%
- 盈亏平衡临界值：每日出单 >= 43 单
- 执行后财务估值：下半月将达 65单/日；第二个月预计将达 90单/日，月流水突破9万元，实现120%盈利反弹。

========================================
         【 硕果AI 智能顾问矩阵联合会签 】
 战略顾问 · 营销顾问 · 财务顾问 · 运营顾问
 数据库检索证明：本方案与高新餐饮大盘契合度：98.7%
 持续自主学习哨兵机制：【已开启】
========================================
`;

  // Dynamic system timecode refresh
  useEffect(() => {
    const clockInterval = setInterval(() => {
      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, "0");
      const ms = now.getMilliseconds().toString().substring(0, 2).padStart(2, "0");
      const code = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}.${ms}`;
      setTimecode(code);
    }, 45);
    return () => clearInterval(clockInterval);
  }, []);

  // Safe timer clearing helper
  const clearAllTimers = () => {
    if (taskTimerRef.current) clearTimeout(taskTimerRef.current);
    if (reportTimerRef.current) clearTimeout(reportTimerRef.current);
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  // Set system background Canvas particles for maximum 16:9 high-end aesthetic
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle pool
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
    }[] = [];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 2 + 0.5,
        color: i % 2 === 0 ? "212, 175, 55" : "6, 182, 212", // Gold and Cyan
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grids
      ctx.strokeStyle = "rgba(255, 255, 255, 0.015)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particle net
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Bounce boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        // Connect particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            // Blend colors based on distance
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Auto-scroll logs
  useEffect(() => {
    if (activeLogsEndRef.current) {
      activeLogsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [systemLogs]);

  // Auto-scroll report during typewriting
  useEffect(() => {
    if (reportEndRef.current) {
      reportEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [printedReport]);

  // Auto-scroll SOP tracing of sub-tasks
  useEffect(() => {
    if (sopEndRef.current) {
      sopEndRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [currentTaskIndex, currentStageIndex, isStageRunning]);

  // Handle Enterprise Context Ingestion
  const handleInjectedContext = () => {
    if (!companyName || !companyType || !statusText || !goalText) {
      alert("请填写完整的企业画像，以便 Agent 顺畅接入！");
      return;
    }

    setHasContext(true);
    setSystemLogs((prev) => [
      ...prev,
      `SYS [${timecode}]: SCANNING COMPANY METADATA...`,
      `SYS [${timecode}]: Injected context: "${companyName}" | ${companyType} | ${teamSize}`,
      `SYS [${timecode}]: Consulting goal identified: ${goalText.substring(0, 36)}...`,
      `SYS [${timecode}]: ALL MEMORY MATRICES SET TO ONLINE. READY TO COMPUTE.`
    ]);

    // Unlock phase 1 automatically
    setCurrentStageIndex(0);
    startStage(0);
  };

  // Launch the typewriter effect for the strategic output report
  const runReportTypewriter = () => {
    let charIndex = 0;
    setPrintedReport("");
    setIsReportCompiled(false);

    if (reportTimerRef.current) clearInterval(reportTimerRef.current);

    reportTimerRef.current = setInterval(() => {
      if (charIndex < finalReportMarkdown.length) {
        setPrintedReport((prev) => prev + finalReportMarkdown.charAt(charIndex));
        charIndex += 12; // Render fast to simulate presentation speed
      } else {
        if (reportTimerRef.current) clearInterval(reportTimerRef.current);
        setIsReportCompiled(true);
        setSystemLogs((prev) => [
          ...prev,
          `SYS [${timecode}]: [SUCCESS] White-box Strategic consulting report compiled successfully.`
        ]);
      }
    }, 15);
  };

  // Execute a targeted Stage and compile task-trace flow
  const startStage = (stageIdx: number) => {
    if (stageIdx < 0 || stageIdx >= stages.length) return;

    setIsStageRunning(true);
    setCurrentStageIndex(stageIdx);
    setCurrentTaskIndex(0);

    const stage = stages[stageIdx];
    setSystemLogs((prev) => [
      ...prev,
      `STAGE [${timecode}]: Initializing ${stage.title} - ${stage.desc}`
    ]);

    // Track active agents and flash connection lines
    setActiveAgentsCount(stage.agentsActive.length);

    executeTask(stageIdx, 0);
  };

  const executeTask = (stageIdx: number, taskIdx: number) => {
    const stage = stages[stageIdx];
    if (taskIdx >= stage.tasks.length) {
      // Completed all tasks for this stage
      setIsStageRunning(false);
      setSystemLogs((prev) => [
        ...prev,
        `STAGE [${timecode}]: ${stage.title} completed successfully. Ready for Operator Approval to proceed.`
      ]);

      // If last stage, complete everything
      if (stageIdx === stages.length - 1) {
        setIsWorkflowComplete(true);
      }
      return;
    }

    setCurrentTaskIndex(taskIdx);
    const task = stage.tasks[taskIdx];

    // Simulating system metrics and confidence fluctuation
    if (task.metricImpact) {
      if (task.metricImpact.tokens) setTokenCount(task.metricImpact.tokens);
      if (task.metricImpact.confidence) setConfidence(task.metricImpact.confidence);
      if (task.metricImpact.fragments) setKnowledgeFragments(task.metricImpact.fragments);
    }

    // Hit corresponding elements in knowledge retrieved section
    if (stageIdx === 3) {
      // Stage 4 is knowledge retrieval
      setRetrievedItems((prev) =>
        prev.map((item, idx) => {
          if (idx <= taskIdx * 2 + 1 && idx < prev.length) {
            return { ...item, hit: true, timestamp: timecode };
          }
          return item;
        })
      );
    }

    // Trigger report generation streaming instantly in stage 7
    if (stageIdx === 6 && taskIdx === 1) {
      runReportTypewriter();
    }

    setSystemLogs((prev) => [...prev, `OP [${timecode}]: Running: -> ${task.name}`]);

    // Auto-advance task execution
    taskTimerRef.current = setTimeout(() => {
      setSystemLogs((prev) => [
        ...prev,
        `TRACE: ${task.log}`,
        `RESULT: ${task.result}`
      ]);
      executeTask(stageIdx, taskIdx + 1);
    }, task.duration);
  };

  // Move operator to next strategic dashboard phase
  const handleNextStage = () => {
    if (isStageRunning) return;
    if (currentStageIndex < stages.length - 1) {
      const nextIdx = currentStageIndex + 1;
      startStage(nextIdx);
    }
  };

  // Reset demo back to clean initial state
  const handleResetDemo = () => {
    clearAllTimers();
    setHasContext(false);
    setCurrentStageIndex(-1);
    setCurrentTaskIndex(-1);
    setIsStageRunning(false);
    setIsWorkflowComplete(false);
    setTokenCount(0);
    setConfidence(0);
    setActiveAgentsCount(0);
    setKnowledgeFragments(0);
    setPrintedReport("");
    setIsReportCompiled(false);
    setSelectedAgentId(null);
    setRetrievedItems((prev) => prev.map((item) => ({ ...item, hit: false, timestamp: "" })));
    setSystemLogs([
      "SYS: System reset completed. Standby to reload enterprise consultation parameters."
    ]);
  };

  // Toggle Presentation Fullscreen
  const [isFullscreen, setIsFullscreen] = useState(false);
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch((err) => {
        console.error("Fullscreen error: ", err);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  // Check state to render dynamic styling tags
  const getStageNodeStatus = (idx: number) => {
    if (isWorkflowComplete) return "completed";
    if (idx === currentStageIndex) {
      return isStageRunning ? "active" : "completed";
    }
    if (idx < currentStageIndex) return "completed";
    return "pending";
  };

  return (
    <div id="suoguo-command-cabin" className="relative h-screen max-h-screen text-[#e0e0e0] flex flex-col overflow-hidden bg-[#050505]">
      {/* Dynamic particles & technical net graph */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Futuristic Background Grids and Scanners */}
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-[#00F0FF]/5 to-transparent pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(26,26,26,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(26,26,26,0.3)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0 animate-grid-move" />

      {/* Cyberpunk scanning line */}
      <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent pointer-events-none z-0 top-0 animate-scan" />

      {/* ================= HEADER (A: 顶部状态栏) ================= */}
      <header className="relative z-10 border-b border-[#1a1a1a] bg-[#080808]/60 backdrop-blur-md px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-md shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            {/* Glowing launcher badge */}
            <div className="absolute -inset-1 rounded-sm bg-gradient-to-r from-[#D4AF37] to-[#00F0FF] opacity-60 blur-xs animate-pulse-slow" />
            <div className="relative bg-[#080808] border border-[#D4AF37]/40 px-3 py-1 rounded-xs flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-bold tracking-widest text-[#D4AF37] font-digital text-sm">硕果AI</span>
            </div>
          </div>
          <div className="h-4 w-[1px] bg-[#1a1a1a]" />
          <div className="flex flex-col">
            <span className="text-[10px] tracking-widest text-[#D4AF37]/90 font-digital font-medium">WHITE-BOX AGENTIC SYSTEM</span>
            <span className="text-[9px] text-[#a0a0a0]">可以让每个企业家都拥有一个永不疲倦的 AI 合伙人</span>
          </div>
        </div>

        {/* Live Status Indicators */}
        <div className="flex flex-wrap items-center gap-6 text-xs font-digital">
          <div className="flex items-center gap-2 bg-[#080808]/90 border border-[#1a1a1a] px-3 py-1.5 rounded-sm">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${hasContext ? "bg-[#D4AF37]" : "bg-red-500"}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${hasContext ? "bg-[#D4AF37]" : "bg-red-500"}`}></span>
            </span>
            <span className="text-slate-400 text-[11px] font-bold">STATE:</span>
            <span className={`font-semibold ${hasContext ? "text-[#D4AF37] gold-glow" : "text-red-500 text-xs"}`}>
              {hasContext ? "INFERENCE ACTIVE" : "LOCK / STANDBY"}
            </span>
          </div>

          <div className="flex items-center gap-1 bg-[#080808]/90 border border-[#1a1a1a] px-3 py-1.5 rounded-sm shadow-inner">
            <Clock className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span className="text-slate-500 text-[10px]">TIMECODE:</span>
            <span className="text-[#00F0FF] font-bold min-w-[90px] cyan-glow">{timecode}</span>
          </div>

          <div className="flex items-center gap-4 bg-[#080808]/90 border border-[#1a1a1a] px-4 py-1.5 rounded-sm">
            <div className="flex flex-col items-center">
              <span className="text-[8.5px] text-slate-500">TOKENS EXPENDED</span>
              <span className="text-white text-xs font-bold font-digital bg-zinc-950/50 px-1 py-0.2">{tokenCount.toLocaleString()}</span>
            </div>
            <div className="w-[1px] h-6 bg-[#1a1a1a]" />
            <div className="flex flex-col items-center">
              <span className="text-[8.5px] text-slate-500">ACTIVE ADVISORS</span>
              <span className="text-[#D4AF37] font-bold text-xs font-digital">{activeAgentsCount} / 8</span>
            </div>
            <div className="w-[1px] h-6 bg-[#1a1a1a]" />
            <div className="flex flex-col items-center">
              <span className="text-[8.5px] text-slate-500">CONFIDENCE INDEX</span>
              <span className="text-emerald-400 font-bold text-xs font-digital">{confidence}%</span>
            </div>
            <div className="w-[1px] h-6 bg-[#1a1a1a]" />
            <div className="flex flex-col items-center">
              <span className="text-[8.5px] text-slate-500">RETRIEVED FRAGMENTS</span>
              <span className="text-[#00F0FF] font-bold text-xs font-digital">{knowledgeFragments}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ================= HIGH-END WORKFLOW TRACK (C: 中央主工作流轨道) ================= */}
      <section className="relative z-10 bg-[#080808]/30 border-b border-[#1a1a1a] py-2.5 px-4 overflow-x-auto shrink-0">
        <div id="workflow-path-rail" className="max-w-7xl mx-auto flex items-center justify-between min-w-[1000px] gap-2 px-4">
          {stages.map((stg, idx) => {
            const status = getStageNodeStatus(idx);
            const isCompleted = status === "completed";
            const isActive = status === "active";
            const isPending = status === "pending";

            return (
              <React.Fragment key={stg.id}>
                {/* Node representation */}
                <button
                  onClick={() => {
                    if (hasContext && !isStageRunning && idx <= currentStageIndex + 1) {
                      startStage(idx);
                    }
                  }}
                  disabled={!hasContext || isStageRunning}
                  className={`flex items-center gap-3 p-2.5 rounded-md border transition-all duration-300 text-left relative overflow-hidden group max-w-[170px] ${
                    isActive
                      ? "glass-panel-gold border-[#D4AF37] text-white opacity-100 ring-1 ring-[#D4AF37]/20 shadow-[0_0_15px_rgba(212,175,55,0.25)] scale-102"
                      : isCompleted
                      ? "bg-[#080808]/50 border-[#00F0FF]/40 text-[#00F0FF] opacity-90"
                      : "bg-[#080808]/40 border-[#1a1a1a] text-slate-500 opacity-40 hover:opacity-60 cursor-not-allowed"
                  }`}
                  id={`node-stage-${idx}`}
                >
                  <div className={`w-6 h-6 rounded-sm flex items-center justify-center font-digital text-xs font-bold border ${
                    isActive
                      ? "bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]"
                      : isCompleted
                      ? "bg-[#00F0FF]/10 border-[#00F0FF] text-[#00F0FF]"
                      : "bg-black/50 border-[#1a1a1a] text-slate-500"
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] font-bold tracking-tight font-digital truncate block">
                      {stg.title.split(" ")[1]}
                    </span>
                    <span className="text-[8px] text-slate-400 truncate font-semibold block">
                      {isActive ? "正在计算中..." : isCompleted ? "[ 已完成 ]" : "等待就绪..."}
                    </span>
                  </div>

                  {/* Corner indicator dots */}
                  {isActive && (
                    <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#D4AF37]"></span>
                    </span>
                  )}
                </button>

                {/* Arrow Connector with cyber-line flowing */}
                {idx < stages.length - 1 && (
                  <div className="flex-1 max-w-[40px] flex items-center justify-center relative">
                    <div className="w-full h-[1px] bg-[#1a1a1a] relative">
                      {/* Highlighted flowing energy when preceding nodes are finished */}
                      {(isCompleted || isActive) && (
                        <div className={`absolute top-0 bottom-0 left-0 bg-gradient-to-r ${isCompleted ? 'from-[#00F0FF] to-[#00F0FF]/50' : 'from-[#00F0FF] to-[#D4AF37]'} animate-pulse`} style={{ width: "100%" }} />
                      )}
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isCompleted ? 'text-[#00F0FF]' : isActive ? 'text-[#D4AF37]' : 'text-slate-800'}`} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* ================= MAIN COCKPIT BODY ================= */}
      <main className="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-3 p-3 z-10 min-h-0 overflow-hidden h-full">

        {/* ========== LEFT PANEL: B.企业信息输入 & F. 知识检索 ========== */}
        <section className="lg:col-span-1 flex flex-col gap-3 h-full overflow-hidden min-h-0">

          {/* B. 企业信息输入区 */}
          <div id="company-profile-deck" className="glass-panel rounded-lg p-3 relative overflow-hidden flex flex-col flex-1 min-h-0">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
            <div className="flex items-center gap-2 mb-3">
              <Database className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <h2 className="text-xs font-bold tracking-widest text-[#e0e0e0] uppercase font-digital">客户画像及输入空间</h2>
              <span className="text-[7.5px] px-1 py-0.2 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-digital rounded-xs">
                SOP INJECTION
              </span>
            </div>

            {hasContext ? (
              // Locked context mode - highly glowing & golden
              <div className="flex-1 flex flex-col justify-between border border-[#D4AF37]/25 bg-[#D4AF37]/5 p-2.5 rounded-md animate-pulse overflow-y-auto min-h-0 text-[11px] leading-snug">
                <div className="space-y-3 text-xs relative">
                  <div className="absolute -right-2 -top-2 opacity-10">
                    <Fingerprint className="w-16 h-16 text-[#D4AF37]" />
                  </div>
                  <div>
                    <label className="text-[9px] text-[#808080] tracking-wider font-digital uppercase block">企业名称</label>
                    <span className="text-sm font-bold text-[#D4AF37] gold-glow">{companyName}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div>
                      <label className="text-[9px] text-[#808080] tracking-wider font-digital uppercase block">行业类型</label>
                      <span className="text-xs font-semibold text-slate-300">{companyType}</span>
                    </div>
                    <div>
                      <label className="text-[9px] text-[#808080] tracking-wider font-digital uppercase block">编制规模</label>
                      <span className="text-xs font-semibold text-slate-300">{teamSize}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <label className="text-[9px] text-[#808080] tracking-wider font-digital uppercase block">所在区域</label>
                    <span className="text-xs text-slate-300">{region}</span>
                  </div>
                  <div className="mt-2 text-[11px] bg-black/40 p-2 border border-[#1a1a1a] rounded-xs space-y-1">
                    <div className="flex items-center gap-1.5 border-b border-[#1a1a1a] pb-1 mb-1">
                      <span className="w-1 h-1 bg-red-500 rounded-full animate-ping"></span>
                      <span className="text-[9px] text-red-400 font-digital uppercase">现经营痛点</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed text-[11px] select-none">{statusText}</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D4AF37]/10 text-[9px] text-[#D4AF37]/80 font-digital space-y-1">
                  <div className="flex items-center gap-1">
                    <Check className="w-3 h-3 text-[#D4AF37]" />
                    <span>Enterprise Context Injected</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Check className="w-3 h-3 text-[#D4AF37]" />
                    <span>White-box trace enabled</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Check className="w-3 h-3 text-[#D4AF37]" />
                    <span>Consulting memory initialized</span>
                  </div>
                </div>
              </div>
            ) : (
              // Active form input deck
              <div className="flex-1 flex flex-col justify-between space-y-2 overflow-hidden min-h-0">
                <div className="space-y-2 text-xs overflow-y-auto pr-1 flex-1 min-h-0">
                  <div>
                    <label className="text-[9px] text-[#808080] uppercase tracking-widest font-digital block mb-1">企业名称</label>
                    <input
                      type="text"
                      className="w-full bg-[#080808]/85 border border-[#1a1a1a] focus:border-[#D4AF37]/60 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 font-digital"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] text-[#808080] uppercase tracking-widest font-digital block mb-1">企业类型</label>
                      <input
                        type="text"
                        className="w-full bg-[#080808]/85 border border-[#1a1a1a] focus:border-[#D4AF37]/60 rounded px-2 px-1.5 text-slate-200 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 font-digital"
                        value={companyType}
                        onChange={(e) => setCompanyType(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] text-[#808080] uppercase tracking-widest font-digital block mb-1">团队规模</label>
                      <input
                        type="text"
                        className="w-full bg-[#080808]/85 border border-[#1a1a1a] focus:border-[#D4AF37]/60 rounded px-2 px-1.5 text-slate-200 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 font-digital"
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[9px] text-[#808080] uppercase tracking-widest font-digital block mb-1">所在地区</label>
                    <input
                      type="text"
                      className="w-full bg-[#080808]/85 border border-[#1a1a1a] focus:border-[#D4AF37]/60 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/40 font-digital"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-[#808080] uppercase tracking-widest font-digital block mb-1">经营现状</label>
                    <textarea
                      rows={2}
                      className="w-full bg-[#080808]/85 border border-[#1a1a1a] focus:border-[#D4AF37]/60 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none text-[11px] leading-snug resize-none font-digital"
                      value={statusText}
                      onChange={(e) => setStatusText(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-[#808080] uppercase tracking-widest font-digital block mb-1">咨询目标</label>
                    <textarea
                      rows={2}
                      className="w-full bg-[#080808]/85 border border-[#1a1a1a] focus:border-[#D4AF37]/60 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none text-[11px] leading-snug resize-none font-digital"
                      value={goalText}
                      onChange={(e) => setGoalText(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  onClick={handleInjectedContext}
                  className="w-full mt-3 bg-[#D4AF37] hover:bg-yellow-500 text-black py-2 rounded font-digital text-xs font-extrabold transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.25)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>发送企业信息</span>
                </button>
              </div>
            )}
          </div>

          {/* F. 知识检索区 */}
          <div id="knowledge-base-deck" className="glass-panel rounded-lg p-3 flex-1 flex flex-col min-h-0 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent" />
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#00F0FF] shrink-0" />
                <h2 className="text-xs font-bold tracking-widest text-[#fff] uppercase font-digital">高维知识匹配索引</h2>
              </div>
              <span className="text-[8px] px-1 bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30 font-digital rounded-xs">
                K-MAP RETRIEVED
              </span>
            </div>

            <p className="text-[10px] text-slate-400 leading-snug mb-3 select-none">
              针对高新餐饮典型客群、外卖毛利临控、极致出餐动线匹配行业知识向量：
            </p>

            {/* Scrollable simulated database list */}
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 text-xs">
              {retrievedItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`p-2 rounded border transition-all duration-500 flex flex-col gap-1 relative overflow-hidden ${
                    item.hit
                      ? "border-[#00F0FF]/40 bg-[#00F0FF]/5 cyan-border-glow translate-x-1"
                      : "border-[#1a1a1a] bg-[#0c0c0c]/80 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-semibold ${item.hit ? "text-[#00F0FF]" : "text-slate-500"}`}>
                      K-VEC-{index + 10}0{" "}
                      {item.hit && <span className="text-[8px] text-[#D4AF37] font-digital font-medium uppercase ml-1 animate-pulse">[ 匹配抓取 ]</span>}
                    </span>
                    <span className="text-[8px] text-slate-500 font-digital">
                      {item.hit ? item.timestamp : "STANDBY"}
                    </span>
                  </div>
                  <p className={`text-[10.5px] truncate ${item.hit ? "text-slate-100 font-medium" : "text-slate-500"}`}>
                    {item.label}
                  </p>

                  <div className={`absolute left-0 top-0 bottom-0 w-0.5 ${item.hit ? 'bg-[#00F0FF]' : 'bg-transparent'}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== CENTER DOUBLE PANEL (E: 智能顾问矩阵 & G: 策略仿真) ========== */}
        <section className="lg:col-span-2 flex flex-col gap-3 h-full overflow-hidden min-h-0">

          {/* E. Managed Agent 智能顾问矩阵 */}
          <div id="advisors-network-panel" className="glass-panel rounded-lg p-3 border border-[#1a1a1a] flex-[1.1] relative flex flex-col min-h-0 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <h2 className="text-xs font-bold tracking-widest text-slate-100 uppercase font-digital">Managed Agent 智能顾问矩阵</h2>
              </div>
              <span className="text-[8.5px] px-1 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 font-digital rounded-xs">
                CONSTELLATION FORCE
              </span>
            </div>

            <p className="text-[10px] text-slate-400 select-none mb-4">
              主脑 Orchestrator 精密链接 8 大专业数字顾问，通过分工诊断、分布式计算、冲突回溯完成方案合流。
            </p>

            {/* Simulated spatial constellation map / orbit container */}
            <div className="flex-1 relative bg-[#080808]/45 border border-[#1a1a1a] rounded-md flex items-center justify-center p-4">
              {/* Radial Orbit Circles */}
              <div className="absolute w-[240px] h-[240px] border border-dashed border-[#1a1a1a] rounded-full pointer-events-none animate-spin" style={{ animationDuration: "120s" }} />
              <div className="absolute w-[140px] h-[140px] border border-dashed border-[#00F0FF]/15 rounded-full pointer-events-none animate-spin" style={{ animationDuration: "40s", animationDirection: "reverse" }} />

              {/* Central orchestrator node */}
              <div className="absolute flex flex-col items-center justify-center z-13">
                <button
                  onClick={() => setSelectedAgentId("orchestrator")}
                  className={`w-[60px] h-[60px] rounded-full flex flex-col items-center justify-center border transition-all duration-300 relative cursor-pointer ${
                    currentStageIndex >= 0
                      ? "bg-[#00F0FF]/15 border-[#00F0FF] shadow-[0_0_22px_rgba(0,240,255,0.45)] ring-2 ring-[#00F0FF]/25 scale-105"
                      : "bg-[#0c0c0c] border-[#1a1a1a] opacity-80"
                  }`}
                >
                  <Cpu className={`w-6.5 h-6.5 ${currentStageIndex >= 0 ? "text-[#00F0FF] animate-pulse animate-spin" : "text-slate-500"}`} style={{ animationDuration: "12s" }} />
                  <span className={`text-[7px] font-digital font-bold mt-1 uppercase scale-90 ${currentStageIndex >= 0 ? "text-[#00F0FF]" : "text-slate-400"}`}>ORCHESTRATOR</span>
                </button>
              </div>

              {/* Coordinates mappings for the circular matrix nodes */}
              {agents.filter(a => a.id !== "orchestrator").map((agent) => {
                const angleRad = (agent.angle * Math.PI) / 180;
                // Distance from center
                const radius = 110;
                const tx = Math.cos(angleRad) * radius;
                const ty = Math.sin(angleRad) * radius;

                // Judge whether this agent is currently active based on stage requirements
                const activeInStage = currentStageIndex >= 0 && stages[currentStageIndex].agentsActive.includes(agent.id);
                const isSelected = selectedAgentId === agent.id;

                return (
                  <div
                    key={agent.id}
                    className="absolute z-12 transition-all duration-300"
                    style={{
                      transform: `translate(${tx}px, ${ty}px)`,
                    }}
                  >
                    <button
                      onClick={() => setSelectedAgentId(agent.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 cursor-pointer relative group ${
                        activeInStage
                          ? "bg-[#D4AF37]/20 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)] scale-110"
                          : isSelected
                          ? "bg-[#080808] border-[#D4AF37]/50 shadow-[0_0_10px_rgba(212,175,55,0.15)]"
                          : "bg-[#050505]/95 border-[#1a1a1a] hover:border-[#D4AF37]/55 hover:scale-105"
                      }`}
                    >
                      {/* Interactive glowing energy stream from orchestrator to active nodes */}
                      {activeInStage && (
                        <div className="absolute inset-0 rounded-full border border-[#D4AF37] animate-ping opacity-30" />
                      )}

                      <span className={`text-[9.5px] font-bold font-digital uppercase ${activeInStage ? "text-[#D4AF37]" : "text-slate-400"}`}>
                        {agent.name.substring(0, 2)}
                      </span>

                      {/* Micro role tooltip on hover */}
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 hidden group-hover:block z-20 bg-[#050505] border border-[#1a1a1a] px-2 py-0.5 rounded text-[8px] text-white font-digital whitespace-nowrap">
                        {agent.name}
                      </span>
                    </button>
                  </div>
                );
              })}

              {/* Agent interactions connecting rays */}
              {currentStageIndex >= 0 && (
                <svg className="absolute w-[320px] h-[320px] pointer-events-none z-10" viewBox="0 0 320 320">
                  {agents.filter(a => a.id !== "orchestrator").map((agent) => {
                    const activeInStage = stages[currentStageIndex].agentsActive.includes(agent.id);
                    if (!activeInStage) return null;

                    const angleRad = (agent.angle * Math.PI) / 180;
                    const radius = 110;

                    // Centered coordinate system
                    const cx = 160;
                    const cy = 160;
                    const endX = cx + Math.cos(angleRad) * radius;
                    const endY = cy + Math.sin(angleRad) * radius;

                    return (
                      <g key={agent.id}>
                        {/* Shimmering background trail */}
                        <line
                          x1={cx}
                          y1={cy}
                          x2={endX}
                          y2={endY}
                          stroke="#D4AF37"
                          strokeWidth="2"
                          className="opacity-25"
                        />
                        {/* Moving flow particles / data packages stream */}
                        <line
                          x1={cx}
                          y1={cy}
                          x2={endX}
                          y2={endY}
                          stroke="#D4AF37"
                          strokeWidth="1.8"
                          strokeDasharray="6 4"
                          className="animate-svg-flow opacity-90 drop-shadow-[0_0_4px_#D4AF37]"
                        />
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            {/* Mini focus details bar below circle */}
            <div className="bg-[#050505]/80 border border-[#1a1a1a] rounded-md p-3 text-xs mt-3">
              {selectedAgentId ? (
                (() => {
                  const agent = agents.find((a) => a.id === selectedAgentId);
                  if (!agent) return null;
                  const isActive = currentStageIndex >= 0 && stages[currentStageIndex].agentsActive.includes(agent.id);
                  return (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#D4AF37] font-digital text-[12.5px] uppercase flex items-center gap-1">
                          {agent.name}
                          <span className="text-[9px] text-[#808080] font-normal">({agent.role})</span>
                        </span>
                        {isActive ? (
                          <span className="text-[8px] bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/35 px-1 py-0.2 rounded-xs font-digital font-bold animate-pulse">
                            ● ACTIVE RUNNING
                          </span>
                        ) : (
                          <span className="text-[8px] bg-[#0c0c0c] border border-[#1a1a1a] text-slate-500 px-1 py-0.2 rounded-xs font-digital font-bold">
                            STANDBY
                          </span>
                        )}
                      </div>
                      <p className="text-slate-300 text-[10.5px] leading-snug">{agent.desc}</p>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {agent.specialties.map((spec) => (
                          <span key={spec} className="text-[9px] bg-[#080808]/80 border border-[#1a1a1a] text-slate-300 px-1.5 py-0.5 rounded-sm">
                            {spec}
                          </span>
                        ))}
                      </div>
                      {isActive && (
                        <div className="text-[9.5px] leading-relaxed pt-1.5 border-t border-[#1a1a1a] mt-1 text-[#00F0FF] flex items-center gap-1 font-digital truncate animate-pulse-slow">
                          <Terminal className="w-3 h-3 text-[#00F0FF] shrink-0" />
                          <span>Action: {agent.action}</span>
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <div className="text-slate-500 text-[10.5px] text-center py-2 flex items-center justify-center gap-1 font-digital">
                  <Fingerprint className="w-4 h-4 text-slate-600 animate-pulse" />
                  <span>点击会审星座矩阵节点以审查特定数字顾问的上下文与职责</span>
                </div>
              )}
            </div>
          </div>

          {/* G. 策略仿真区 */}
          <div id="simulation-panel" className="glass-panel rounded-lg p-3 border border-[#1a1a1a] relative flex flex-col flex-[0.9] min-h-0 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/15 to-transparent" />
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-[#00F0FF] shrink-0" />
                <h2 className="text-xs font-bold tracking-widest text-[#fff] uppercase font-digital">策模型策略仿真与压力测试 (Strategic Sandbox)</h2>
              </div>
              <span className="text-[8px] px-1 bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/25 font-digital rounded-xs">
                SIM GAMEPLAY
              </span>
            </div>

            <p className="text-[10px] text-slate-400 select-none mb-2 limit-line-2">
              在虚拟博弈沙包中推演餐饮痛点方案，预测毛利、客流及后厨压力表现，从而提纯最安全的综合报告。
            </p>

            {currentStageIndex === 4 && <AiSimulationTracker />}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5 flex-1 min-h-0 overflow-y-auto p-1">
              {plans.map((p) => {
                const isTop3 = p.id === "plan-5" || p.id === "plan-4" || p.id === "plan-1";
                
                let displayScoreText = "";
                let evalStatus = "";
                let progressWidth = 0;
                let isGlowing = false;

                if (currentStageIndex < 4) {
                  displayScoreText = "--分";
                  evalStatus = "未开始";
                  progressWidth = 0;
                } else if (currentStageIndex === 4 && isStageRunning) {
                  // Active simulation based on current running Task index
                  const isPlan1Active = currentTaskIndex === 0 && p.id === "plan-1";
                  const isPlan5Active = currentTaskIndex === 1 && p.id === "plan-5";
                  const isPlan6Active = currentTaskIndex === 2 && p.id === "plan-6";
                  
                  const isPlan1Done = currentTaskIndex > 0 && p.id === "plan-1";
                  const isPlan5Done = currentTaskIndex > 1 && p.id === "plan-5";
                  const isPlan6Done = currentTaskIndex > 2 && p.id === "plan-6";

                  if (isPlan1Active || isPlan5Active || isPlan6Active) {
                    evalStatus = "SIM GAMEPLAY";
                    displayScoreText = Math.floor(Math.random() * 15 + p.score - 5) + "分"; // dynamic fluctuate near score
                    progressWidth = p.score;
                    isGlowing = true;
                  } else if (isPlan1Done || isPlan5Done || isPlan6Done) {
                    evalStatus = "VERIFIED";
                    displayScoreText = p.score + "分";
                    progressWidth = p.score;
                  } else {
                    evalStatus = "QUEUED";
                    displayScoreText = "...";
                    progressWidth = 10;
                  }
                } else {
                  // Completed stage 5 or subsequent stages
                  displayScoreText = p.score + "分";
                  evalStatus = isTop3 ? "★ APPROVED" : "DEPRECATED";
                  progressWidth = p.score;
                }

                let cardStyle = "border-[#1a1a1a] bg-[#080808]/50 opacity-90";

                if (currentStageIndex === 4 && isStageRunning) {
                  if (isGlowing) {
                    cardStyle = "border-[#00F0FF] bg-[#00F0FF]/10 shadow-[0_0_8px_rgba(0,240,255,0.25)] scale-[1.01] z-10 duration-75";
                  } else {
                    cardStyle = "border-[#1a1a1a] bg-[#0c0c0c]/60 opacity-80 animate-pulse-slow";
                  }
                } else if (currentStageIndex > 4 || (currentStageIndex === 4 && !isStageRunning)) {
                  if (isTop3) {
                    cardStyle = "border-[#D4AF37] bg-[#D4AF37]/5 shadow-[0_0_10px_rgba(212,175,55,0.25)] scale-[1.01] z-10 border-double";
                  } else {
                    cardStyle = "border-[#1a1a1a]/55 bg-[#080808]/15 opacity-50 saturate-50";
                  }
                }

                return (
                  <div
                    key={p.id}
                    className={`p-1.5 rounded-sm border transition-all duration-300 relative flex flex-col justify-between overflow-hidden gap-1 min-h-[64px] ${cardStyle}`}
                  >
                    {/* Diagonal Scanner background laser sweep only on current module stage */}
                    {currentStageIndex === 4 && isStageRunning && (
                      <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#00F0FF]/40 to-transparent shadow-[0_0_6px_#00F0FF] animate-scan pointer-events-none z-10" />
                    )}

                    <div className="min-w-0">
                      <div className="flex items-center justify-between mb-0.5 gap-1">
                        <span className="text-[7.5px] font-digital px-1 py-0.1 rounded-xs border border-[#1a1a1a] bg-[#0c0c0c] text-slate-400 font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                          {p.tag}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          {currentStageIndex >= 4 && !isStageRunning && isTop3 && (
                            <span className="text-[7px] text-[#D4AF37] font-digital font-bold tracking-tight bg-[#D4AF37]/10 px-0.5 rounded-xs">
                              RECOMMENDED
                            </span>
                          )}
                          <span className={`text-[10px] font-digital font-extrabold ${
                            currentStageIndex >= 4
                              ? p.score >= 80 
                                ? 'text-[#00F0FF]' 
                                : p.score >= 60 
                                  ? 'text-[#D4AF37]' 
                                  : 'text-red-500'
                              : 'text-slate-500'
                          }`}>
                            {displayScoreText}
                          </span>
                        </div>
                      </div>
                      <h3 className={`text-[10.5px] font-bold truncate ${
                        currentStageIndex >= 4 && !isStageRunning && isTop3 
                          ? 'text-[#D4AF37]' 
                          : 'text-slate-100'
                      }`}>
                        {p.name}
                      </h3>
                      <p className="text-[9.5px] text-slate-400 leading-snug break-words line-clamp-2">
                        {p.insight}
                      </p>
                    </div>

                    {/* Progress score bar */}
                    <div className="w-full h-0.5 bg-[#1a1a1a] rounded-full overflow-hidden mt-0.5">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${
                          p.score >= 80 ? 'bg-[#00F0FF]' : p.score >= 60 ? 'bg-[#D4AF37]' : 'bg-red-500'
                        }`}
                        style={{ width: `${progressWidth}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========== RIGHT PANEL: D.阶段详情 & H.最终报告 ========== */}
        <section className="lg:col-span-1 flex flex-col gap-3 h-full overflow-hidden min-h-0">

          {/* D. 当前阶段详情 & SOP */}
          <div id="stage-details-deck" className="glass-panel rounded-lg p-3 border border-[#1a1a1a] relative flex flex-col flex-1 min-h-0 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/25 to-transparent" />
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#00F0FF] shrink-0" />
                <h2 className="text-xs font-bold tracking-widest text-[#fff] uppercase font-digital">当前工步与白盒 SOP 追踪</h2>
              </div>
              <span className="text-[8px] px-1 bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/25 font-digital rounded-xs">
                SOP TRACE
              </span>
            </div>

            {currentStageIndex >= 0 ? (
              <div className="flex-1 flex flex-col justify-between min-h-0 overflow-hidden">
                <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                   <div className="mb-1.5 shrink-0">
                    <span className="text-[10px] uppercase tracking-wider font-digital text-[#D4AF37] font-bold block">
                      STAGE 0{currentStageIndex + 1}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#fff] truncate">{stages[currentStageIndex].title}</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-snug truncate">{stages[currentStageIndex].desc}</p>
                  </div>

                  <div className="space-y-1.5 mt-2 text-xs overflow-y-auto flex-1 min-h-0 pr-1">
                    {stages[currentStageIndex].tasks.map((task, idx) => {
                      const isTaskCompleted = !isStageRunning || currentTaskIndex > idx;
                      const isTaskActive = isStageRunning && currentTaskIndex === idx;

                      return (
                        <div
                          key={task.name}
                          className={`p-2 rounded border transition-all duration-300 relative ${
                            isTaskActive
                              ? "border-[#D4AF37]/45 bg-[#D4AF37]/5 shadow-[0_0_12px_rgba(212,175,55,0.15)] animate-pulse"
                              : isTaskCompleted
                              ? "border-[#00F0FF]/20 bg-[#00F0FF]/5"
                              : "border-[#1a1a1a] opacity-50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <span className={`font-semibold text-[11px] leading-snug ${isTaskActive ? "text-[#D4AF37]" : isTaskCompleted ? "text-[#00F0FF]" : "text-slate-450"}`}>
                              {idx + 1}. {task.name}
                            </span>
                            {isTaskCompleted ? (
                              <Check className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
                            ) : isTaskActive ? (
                              <span className="relative flex h-2 w-2 shrink-0 mt-1">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
                              </span>
                            ) : null}
                          </div>
                          <p className="text-[9.5px] text-slate-400 mt-0.5 leading-snug">{task.desc}</p>

                          {/* Trace Output Log details */}
                          {isTaskActive && (
                            <div className="bg-black/40 border border-[#1a1a1a] p-1 rounded-xs mt-1.5 text-[8.5px] font-digital text-[#D4AF37]">
                              <span className="text-red-400 uppercase font-bold">[INGEST]</span> {task.log}
                            </div>
                          )}

                          {isTaskCompleted && (
                            <div className="bg-black/30 p-1 rounded-xs mt-1 text-[8.5px] font-digital text-[#00F0FF]">
                              <span className="text-[#00F0FF]/90 uppercase font-bold">[RESULT]</span> {task.result}
                            </div>
                          )}
                        </div>
                      );
                    })}
                    <div ref={sopEndRef} />
                  </div>
                </div>

                {/* Micro operational metrics for presentation focus */}
                <div className="mt-4 pt-3 border-t border-[#1a1a1a] text-[9.5px] font-digital text-slate-500 flex items-center justify-between">
                  <span>STAGE TRACK: {isStageRunning ? Math.min(currentTaskIndex + 1, stages[currentStageIndex].tasks.length) : stages[currentStageIndex].tasks.length} / {stages[currentStageIndex].tasks.length} EXEC</span>
                  <span className={`${isStageRunning ? 'text-[#D4AF37]' : 'text-[#00F0FF]'}`}>
                    {isStageRunning ? "AGENT THREADS RUNNING..." : "COMPILATION READY"}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none">
                <Terminal className="w-10 h-10 text-slate-700 mb-2 animate-pulse-slow" />
                <span className="text-xs text-slate-500 font-digital uppercase tracking-widest font-bold">White-Box Monitor Locked</span>
                <p className="text-[10px] text-slate-600 mt-1 max-w-[200px] leading-relaxed">
                  请在左上方输入框中设置或确认企业基本信息，并点击 【发送企业信息】 启动智能顾问矩阵。
                </p>
              </div>
            )}
          </div>

          {/* H. 最终报告输出端 */}
          <div id="report-terminal-deck" className="glass-panel rounded-lg p-3 border border-[#1a1a1a] flex-1 min-h-0 flex flex-col relative overflow-hidden bg-black/80">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <h2 className="text-xs font-bold tracking-widest text-[#fff] uppercase font-digitalGold gold-glow">最终咨询报告流式输出终端</h2>
              </div>
              <span className="text-[8px] px-1 bg-amber-400/10 text-amber-400 border border-amber-400/30 font-digital rounded-xs">
                HEX-DECK GEN
              </span>
            </div>

            {/* Simulated monitor frame scanline */}
            <div className="absolute inset-x-0 h-4 bg-gradient-to-b from-amber-500/10 to-transparent pointer-events-none top-0 z-10" />

            {printedReport ? (
              <div className="flex-1 flex flex-col justify-between min-h-0">
                <div className="flex-1 overflow-y-auto bg-black/90 p-2.5 rounded border border-white/5 font-digital text-[10px] leading-relaxed text-slate-300 pr-1 space-y-2 whitespace-pre-wrap">
                  {printedReport}
                  <div ref={reportEndRef} />
                </div>
                <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between gap-2.5 text-[9px] font-digital">
                  <div className="flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${isReportCompiled ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'}`}></span>
                    <span className="text-slate-400">
                      {isReportCompiled ? "■ REPORT COMPILED" : "▲ COMPILING GENERATION..."}
                    </span>
                  </div>
                  {isReportCompiled && (
                    <span className="font-bold text-amber-300 uppercase tracking-widest shadow-[0_0_8px_rgba(212,175,55,0.2)]">
                      高质量发展咨询报告已生成
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none bg-[#020204]">
                <Fingerprint className="w-10 h-10 text-slate-800 mb-2 animate-pulse" />
                <span className="text-xs text-slate-600 font-digital uppercase tracking-widest font-bold">No Generated Output</span>
                <p className="text-[10px] text-slate-600 mt-1 leading-snug">
                  当工作流演进至第 7 阶段时，数字顾问矩阵将在这里以打字机模式全速流式输出董事会级经营报告。
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ================= CONTROLS SECTION (I: 底部控制区) ================= */}
      <footer className="relative z-10 border-t border-[#1a1a1a] bg-black/60 backdrop-blur-md px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Navigation instructions */}
        <div className="text-xs font-digital text-slate-500 max-w-md select-none hidden md:block">
          {currentStageIndex < 0 ? (
            <span className="text-[#d4af37]/80">◀ 点击左侧的 [发送企业信息] 按钮将川菜馆画像注入系统，并进入工作流。</span>
          ) : isStageRunning ? (
            <span className="text-amber-400 animate-pulse">▲ 数字引擎正在多线程运行中，请等待该阶段的小步骤完全完成并显示 finalized...</span>
          ) : isWorkflowComplete ? (
            <span className="text-emerald-400">▶ 联合交叉校验已达成，报告成功流式分发。演示流程已圆满结束，可点击重置或全屏展示。</span>
          ) : (
            <span className="text-cyan-400 animate-pulse">▶ 阶段已顺利落地！请点击 [下一阶段] 驱动 Orchesrator 推进到下一个工作流。</span>
          )}
        </div>

        {/* Console buttons Deck */}
        <div className="flex items-center gap-3 ml-auto">
          {/* Reset button */}
          <button
            onClick={handleResetDemo}
            className="px-4 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 rounded text-xs font-digital font-bold transition-all duration-300 transform active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>重置演示</span>
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="px-4 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 rounded text-xs font-digital font-bold transition-all duration-300 transform active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{isFullscreen ? "退出全屏" : "全屏展示"}</span>
          </button>

          {/* Next Stage step controller buttons */}
          {currentStageIndex < 0 ? (
            <button
              onClick={handleInjectedContext}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black rounded text-xs font-digital font-extrabold shadow-lg shadow-amber-500/10 transition-all duration-300 transform active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>开始分析流程</span>
            </button>
          ) : (
            <button
              onClick={handleNextStage}
              disabled={isStageRunning || isWorkflowComplete}
              className={`px-5 py-2.5 rounded text-xs font-digital font-extrabold transition-all duration-300 transform active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                isWorkflowComplete
                  ? "bg-emerald-950 border border-emerald-500/30 text-emerald-400 opacity-90 cursor-not-allowed"
                  : isStageRunning
                  ? "bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed opacity-60"
                  : "bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white shadow-lg shadow-cyan-500/15 ring-2 ring-cyan-400/20"
              }`}
            >
              {isStageRunning ? (
                <>
                  <span className="w-3 h-3 border-2 border-slate-500 border-t-slate-200 rounded-full animate-spin shrink-0"></span>
                  <span>正在处理...</span>
                </>
              ) : isWorkflowComplete ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Workflow Complete</span>
                </>
              ) : (
                <>
                  <span>下一阶段: 0{currentStageIndex + 2}</span>
                  <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
                </>
              )}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
