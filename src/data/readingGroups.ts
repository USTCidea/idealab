export interface ReadingGroup {
  id: string;
  name: string;
  teachers: string[];
  members: string[];
}

export interface ReadingActivity {
  id: string;
  groupId: string;
  /** ISO 时间，包含中国时区，例如 2026-09-18T14:00:00+08:00。 */
  startsAt: string;
  endsAt?: string;
  location: string;
  presenters: string[];
  paperTitle: string;
  paperAuthors?: string;
  paperVenue?: string;
  paperDoi?: string;
  paperPdfUrl?: string;
  paperUrl?: string;
  slidesUrl?: string;
  summary?: string;
  /** 未提供具体时间时仅展示日期。 */
  timeTbd?: boolean;
}

// 在这里维护组名、指导老师和成员；未提供的名单保持为空。
export const readingGroups: ReadingGroup[] = [
  {
    id: "group-1",
    name: "合作优化方向",
    teachers: ["刘林冬", "刘许成"],
    members: ["廖祥斌", "吴子翔", "陆运阳"],
  },
  {
    id: "group-2",
    name: "优化学习方向",
    teachers: ["朱龑", "杜建忠", "张勋", "王澹"],
    members: ["林家祥", "段睿", "邢淦琛", "李淑宇", "刘元辛", "金柯", "苏睿涵", "陈郅奥"],
  },
  {
    id: "group-3",
    name: "数据智能方向",
    teachers: ["于成成", "汪勐航", "逯兰", "刘文倩"],
    members: ["徐光辉", "李昊洋", "李鉴岐", "仝宇", "付一郎"],
  },
  {
    id: "group-4",
    name: "运营管理方向",
    teachers: ["李宜福", "卢文涛", "王德瑞"],
    members: ["郭秋炜", "吴天阳", "张芳菲", "郑永胜", "赵俊喆", "李绪泰", "孙钰清"],
  },
];

export const readingGuidelines = [
  {
    title: "双周开展，组内协商",
    description: "原则上每两周开展一次，具体频率和时间由各组成员与负责教师协商确定。每组每次由两位同学各分享一篇论文。",
  },
  {
    title: "精读标注，带着问题分享",
    description: "不要求重新制作完整 PPT，可用简要 PPT 配合论文 PDF 讲解。阅读时标注关键模型、方法和实验结果，记录疑问与不足，并整理个人理解和可能的研究拓展方向。",
  },
  {
    title: "提前通知，落实场地",
    description: "每组确定一位负责同学，至少提前一周将时间、地点、主讲人和论文信息提交给阅读小组组织同学，汇总后由网站负责人付一郎更新。时间确定后，联系团队日历负责人李绪泰预约教室。",
  },
  {
    title: "分享留痕，积累资料",
    description: "汇报结束后，将论文及 PPT 等分享资料交给李昊洋统一归档，积累阅读记录与论文集，供后续学习和研究参考。",
  },
];

export const readingDiscussionQuestions = [
  "论文解决了什么问题？",
  "为什么采用这一方法？",
  "方法的优势与局限是什么？",
  "对自己的研究有什么启发？",
  "还有哪些值得进一步探索的方向？",
];

// 每次活动新增一条记录，保留旧记录。填写示例见 READING_GROUPS.md。
export const readingActivities: ReadingActivity[] = [
  {
    id: "group-1-20261211-01",
    groupId: "group-1",
    startsAt: "2026-12-11T14:00:00+08:00",
    location: "待定",
    presenters: ["刘许成"],
    paperTitle:
      "A characterization of simultaneous optimization, majorization, and (Bi-)submodular polyhedra",
  },
  {
    id: "group-2-20261206-01",
    groupId: "group-2",
    startsAt: "2026-12-06T18:30:00+08:00",
    location: "待定",
    presenters: ["段睿"],
    paperTitle: "Inpatient Overflow Management with Proximal Policy Optimization",
  },
  {
    id: "group-2-20261206-02",
    groupId: "group-2",
    startsAt: "2026-12-06T18:30:00+08:00",
    location: "待定",
    presenters: ["金柯"],
    paperTitle: "A Clustered Overflow Configuration of Inpatient Beds in Hospitals",
  },
  {
    id: "group-3-20261202-01",
    groupId: "group-3",
    startsAt: "2026-12-02T18:30:00+08:00",
    location: "管科楼107",
    presenters: ["徐光辉"],
    paperTitle: "Inverse Optimization for Routing Problems",
  },
  {
    id: "group-1-20261123-01",
    groupId: "group-1",
    startsAt: "2026-11-23T21:00:00+08:00",
    location: "腾讯会议",
    presenters: ["廖祥斌"],
    paperTitle: "Revenue sharing at music streaming platforms",
  },
  {
    id: "group-4-20261121-01",
    groupId: "group-4",
    startsAt: "2026-11-21T09:00:00+08:00",
    location: "待定",
    presenters: ["孙钰清"],
    paperTitle: "Representing Random Utility Choice Models with Neural",
  },
  {
    id: "group-4-20261121-02",
    groupId: "group-4",
    startsAt: "2026-11-21T09:00:00+08:00",
    location: "待定",
    presenters: ["郑永胜"],
    paperTitle:
      "The Click-Based MNL Model: A Framework for Modeling Click Data in Assortment Optimization",
  },
  {
    id: "group-4-20261107-01",
    groupId: "group-4",
    startsAt: "2026-11-07T09:00:00+08:00",
    location: "待定",
    presenters: ["吴天阳"],
    paperTitle:
      "Team Leadership and Performance: Combining the Roles of Direction and Contribution",
  },
  {
    id: "group-4-20261107-02",
    groupId: "group-4",
    startsAt: "2026-11-07T09:00:00+08:00",
    location: "待定",
    presenters: ["赵俊喆"],
    paperTitle:
      "Avoiding Fields on Fire: Information Dissemination Policies for Environmentally Safe Crop-Residue Management",
  },
  {
    id: "group-3-20261118-01",
    groupId: "group-3",
    startsAt: "2026-11-18T19:00:00+08:00",
    location: "管科楼107",
    presenters: ["李昊洋"],
    paperTitle:
      "Data-Driven Mechanism Design: Jointly Eliciting Preferences and Information",
  },
  {
    id: "group-1-20261113-01",
    groupId: "group-1",
    startsAt: "2026-11-13T14:00:00+08:00",
    location: "腾讯会议",
    presenters: ["刘许成"],
    paperTitle:
      "A decomposition algorithm for single and multiobjective integrated market selection and production planning",
  },
  {
    id: "group-3-20261104-01",
    groupId: "group-3",
    startsAt: "2026-11-04T18:30:00+08:00",
    location: "管科楼107",
    presenters: ["付一郎"],
    paperTitle: "3-D Dynamic UAV Base Station Location Problem",
  },
  {
    id: "group-2-20261102-01",
    groupId: "group-2",
    startsAt: "2026-11-02T19:30:00+08:00",
    location: "管科楼105",
    presenters: ["盛舟山"],
    paperTitle: "Mixed-model assembly lines with variable takt and open stations",
  },
  {
    id: "group-2-20261102-02",
    groupId: "group-2",
    startsAt: "2026-11-02T19:30:00+08:00",
    location: "管科楼105",
    presenters: ["苏睿涵"],
    paperTitle: "Beyond IID: Data-Driven Decision Making in Heterogeneous Environments",
  },
  {
    id: "group-4-20261024-01",
    groupId: "group-4",
    startsAt: "2026-10-24T09:00:00+08:00",
    location: "腾讯会议",
    presenters: ["郭秋炜"],
    paperTitle: "Managing Appointment Booking Under Customer Choices",
  },
  {
    id: "group-1-20261017-01",
    groupId: "group-1",
    startsAt: "2026-10-17T19:00:00+08:00",
    location: "腾讯会议",
    presenters: ["陆运阳"],
    paperTitle: "On the Set of Balanced Games",
    paperAuthors: "P. Garcia-Segador, M. Grabisch, P. Miranda",
    paperVenue: "Mathematics of Operations Research, 50(3): 2047–2072, 2025",
  },
  {
    id: "group-2-20261019-01",
    groupId: "group-2",
    startsAt: "2026-10-19T18:30:00+08:00",
    location: "管科楼一楼105研讨室（腾讯会议 710-2973-6895）",
    presenters: ["林家祥"],
    paperTitle: "Data-Driven Ranking and Selection Under Input Uncertainty",
  },
  {
    id: "group-2-20261019-02",
    groupId: "group-2",
    startsAt: "2026-10-19T18:30:00+08:00",
    location: "管科楼一楼105研讨室（腾讯会议 710-2973-6895）",
    presenters: ["刘元辛"],
    paperTitle:
      "Two-Stage Learning to Branch in Branch-Price-and-Cut Algorithms for Solving Vehicle Routing Problems Exactly",
  },
  {
    id: "group-3-20261014-01",
    groupId: "group-3",
    startsAt: "2026-10-14T18:30:00+08:00",
    location: "管科楼107",
    presenters: ["李鉴岐"],
    paperTitle: "Improving Human Sequential Decision Making with Reinforcement Learning",
  },
  {
    id: "group-3-20261021-01",
    groupId: "group-3",
    startsAt: "2026-10-21T18:30:00+08:00",
    location: "管科楼107",
    presenters: ["仝宇"],
    paperTitle: "Nurse Staffing Under Absenteeism: A Distributionally Robust Optimization Approach",
  },
  {
    id: "group-4-20261010-01",
    groupId: "group-4",
    startsAt: "2026-10-10T09:00:00+08:00",
    location: "腾讯会议",
    presenters: ["张芳菲"],
    paperTitle: "The k-Traveling Repairman Problem with Stochastic Service Request Times",
  },
  {
    id: "group-4-20261010-02",
    groupId: "group-4",
    startsAt: "2026-10-10T09:00:00+08:00",
    location: "腾讯会议",
    presenters: ["李绪泰"],
    paperTitle: "Optimal Incentives for Salespeople with Learning",
  },
  {
    id: "group-2-20260927-01",
    groupId: "group-2",
    startsAt: "2026-09-27T18:30:00+08:00",
    location: "管科楼105",
    presenters: ["段睿"],
    paperTitle:
      "From Contextual Data to Newsvendor Decisions: On the Actual Performance of Data-Driven Algorithms",
  },
  {
    id: "group-2-20260927-02",
    groupId: "group-2",
    startsAt: "2026-09-27T18:30:00+08:00",
    location: "管科楼105",
    presenters: ["金柯"],
    paperTitle:
      "Learning in Lost-Sales Inventory Systems with Stochastic Lead Times and Random Supplies",
  },
  {
    id: "group-4-20260905-01",
    groupId: "group-4",
    startsAt: "2026-09-05T09:00:00+08:00",
    location: "腾讯会议",
    presenters: ["吴天阳"],
    paperTitle:
      "Offering memories to sell goods? Pricing and welfare implications of experiential retail",
  },
  {
    id: "group-4-20260905-02",
    groupId: "group-4",
    startsAt: "2026-09-05T09:00:00+08:00",
    location: "腾讯会议",
    presenters: ["赵俊喆"],
    paperTitle:
      "Certificate Trading in the Aviation Fuel Supply Chain under SAF Mandates",
  },
  {
    id: "group-3-20260923-01",
    groupId: "group-3",
    startsAt: "2026-09-23T19:00:00+08:00",
    location: "管科楼105",
    presenters: ["徐光辉"],
    paperTitle:
      "Data-Driven Stochastic Vehicle Routing Problems with Deadlines Under Decision-Dependent Travel Time",
  },
  {
    id: "group-4-20260919-01",
    groupId: "group-4",
    startsAt: "2026-09-19T00:00:00+08:00",
    timeTbd: true,
    location: "腾讯会议",
    presenters: ["孙钰清"],
    paperTitle:
      "A Monotone Approximate Dynamic Programming Approach for the Stochastic Scheduling, Allocation, and Inventory Replenishment Problem: Applications to Drone and Electric Vehicle Battery Swap Stations",
  },
  {
    id: "group-4-20260919-02",
    groupId: "group-4",
    startsAt: "2026-09-19T00:00:00+08:00",
    timeTbd: true,
    location: "腾讯会议",
    presenters: ["郑永胜"],
    paperTitle: "Choice Screen Auctions",
  },
  {
    id: "group-1-20260911-01",
    groupId: "group-1",
    startsAt: "2026-09-11T14:00:00+08:00",
    location: "管科楼219",
    presenters: ["吴子翔"],
    paperTitle: "Capacity sharing and cost allocation among independent firms with congestion",
    paperAuthors: "Yimin Yu, Saif Benjaafar, Yigal Gerchak",
    paperVenue: "Production and Operations Management, 2015",
    paperDoi: "10.1111/poms.12322",
    paperPdfUrl: "reading-papers/capacity-sharing-and-cost-allocation.pdf",
  },
  {
    id: "group-3-20260911-01",
    groupId: "group-3",
    startsAt: "2026-09-11T18:30:00+08:00",
    location: "管科楼105",
    presenters: ["李昊洋"],
    paperTitle: "Menu Pricing of Large Language Models",
    paperAuthors: "Dirk Bergemann, Alessandro Bonatti, Alex Smolin",
    paperVenue: "Cowles Foundation Discussion Paper No. 2502, 2026",
    paperDoi: "10.48550/arXiv.2502.07736",
    paperPdfUrl: "https://cowles.yale.edu/sites/default/files/2026-03/d2502.pdf",
  },
  {
    id: "group-2-20260913-01",
    groupId: "group-2",
    startsAt: "2026-09-13T18:30:00+08:00",
    location: "管科楼107",
    presenters: ["李淑宇"],
    paperTitle: "Learning Memory-Enhanced Improvement Heuristics for Flexible Job Shop Scheduling",
    paperAuthors: "Jiaqi Wang, Zhiguang Cao, Peng Zhao, Rui Cao, Yubin Xiao, Yuan Jiang, You Zhou",
    paperVenue: "NeurIPS 2025",
    paperDoi: "10.52202/085713-2776",
    paperPdfUrl: "https://papers.neurips.cc/paper_files/paper/2025/file/77629f2df5ef97ad967157c69cd8af7b-Paper-Conference.pdf",
  },
  {
    id: "group-2-20260913-02",
    groupId: "group-2",
    startsAt: "2026-09-13T18:30:00+08:00",
    location: "管科楼107",
    presenters: ["陈郅奥"],
    paperTitle: "Automated Scheduling Heuristic Generation and Evaluation via Large Language Model",
    paperAuthors: "Fei Yu, Liang Gao, Xinyu Li, Chao Lu, Qihao Liu",
    paperVenue: "IEEE Transactions on Evolutionary Computation, 2026",
    paperDoi: "10.1109/TEVC.2026.3655772",
    paperPdfUrl: "reading-papers/automated-scheduling-heuristic-generation.pdf",
  },
];

export function getActivityStatus(activity: ReadingActivity, now: number) {
  if (now < Date.parse(activity.startsAt)) return "upcoming";
  if (!activity.endsAt) {
    // 未提供结束时间：以开始日期对应的北京时间次日零点为归档边界。
    const chinaDay = new Date(Date.parse(activity.startsAt) + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const nextMidnight = Date.parse(`${chinaDay}T00:00:00+08:00`) + 24 * 60 * 60 * 1000;
    return now < nextMidnight ? "today" : "past";
  }
  if (now < Date.parse(activity.endsAt)) return "ongoing";
  return "past";
}
