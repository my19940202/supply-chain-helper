/**
 * MVP Mock 数据 - 外贸比价助手
 * 所有数据保存在内存中，小程序重启后恢复初始状态
 */

// 货币列表
const CURRENCIES = ['CNY', 'USD', 'EUR'];

// 供应商列表（用于自动补全）
const SUPPLIERS = [
  '深圳XX工厂',
  '广州XX贸易',
  '东莞XX制品',
  '佛山XX五金',
  '中山XX电子',
  '惠州XX塑胶',
];

// 初始项目列表
const getInitialProjects = () => [
  {
    id: '001',
    name: '客户A - 儿童玩具车 - 2025春季',
    clientName: '客户A',
    quoteCount: 10,
    updatedAt: '2025-02-10',
    hasTop3: true,
    createdAt: '2025-01-15',
  },
  {
    id: '002',
    name: '客户B - 家居收纳盒 - 欧美订单',
    clientName: '客户B',
    quoteCount: 8,
    updatedAt: '2025-02-08',
    hasTop3: true,
    createdAt: '2025-01-20',
  },
  {
    id: '003',
    name: '客户C - LED灯带 - 跨境电商',
    clientName: '客户C',
    quoteCount: 5,
    updatedAt: '2025-02-05',
    hasTop3: false,
    createdAt: '2025-02-01',
  },
];

// 获取项目001的报价数据
const getQuotesForProject001 = () => [
  {
    id: 'q001',
    supplierName: '深圳XX工厂',
    productName: '儿童玩具车',
    unitPrice: 15.8,
    currency: 'USD',
    leadTimeDays: 30,
    totalScore: 4.5,
    isAbnormalLow: false,
    isTop3: true,
    moq: 500,
    specText: '尺寸: 50*30*25cm, 材质: ABS塑料',
  },
  {
    id: 'q002',
    supplierName: '广州XX贸易',
    productName: '儿童玩具车',
    unitPrice: 14.2,
    currency: 'USD',
    leadTimeDays: 25,
    totalScore: 4.6,
    isAbnormalLow: false,
    isTop3: true,
    moq: 300,
    specText: '尺寸: 50*30*25cm, 材质: ABS塑料',
  },
  {
    id: 'q003',
    supplierName: '东莞XX制品',
    productName: '儿童玩具车',
    unitPrice: 12.5,
    currency: 'USD',
    leadTimeDays: 35,
    totalScore: 4.2,
    isAbnormalLow: true,
    isTop3: true,
    moq: 1000,
    specText: '尺寸: 50*30*25cm, 材质: ABS塑料',
  },
  {
    id: 'q004',
    supplierName: '佛山XX五金',
    productName: '儿童玩具车',
    unitPrice: 16.8,
    currency: 'USD',
    leadTimeDays: 28,
    totalScore: 4.3,
    isAbnormalLow: false,
    isTop3: false,
    moq: 500,
    specText: '尺寸: 50*30*25cm, 材质: ABS塑料',
  },
  {
    id: 'q005',
    supplierName: '中山XX电子',
    productName: '儿童玩具车',
    unitPrice: 18.2,
    currency: 'USD',
    leadTimeDays: 22,
    totalScore: 4.4,
    isAbnormalLow: false,
    isTop3: false,
    moq: 200,
    specText: '尺寸: 50*30*25cm, 材质: ABS塑料, 带电子元件',
  },
  {
    id: 'q006',
    supplierName: '惠州XX塑胶',
    productName: '儿童玩具车',
    unitPrice: 15.0,
    currency: 'USD',
    leadTimeDays: 32,
    totalScore: 4.1,
    isAbnormalLow: false,
    isTop3: false,
    moq: 800,
    specText: '尺寸: 50*30*25cm, 材质: PP塑胶',
  },
];

// 获取项目002的报价数据
const getQuotesForProject002 = () => [
  {
    id: 'q101',
    supplierName: '深圳XX工厂',
    productName: '家居收纳盒',
    unitPrice: 3.5,
    currency: 'USD',
    leadTimeDays: 20,
    totalScore: 4.2,
    isAbnormalLow: false,
    isTop3: true,
    moq: 2000,
    specText: '规格: 30*20*15cm, 材质: 塑料',
  },
  {
    id: 'q102',
    supplierName: '广州XX贸易',
    productName: '家居收纳盒',
    unitPrice: 3.2,
    currency: 'USD',
    leadTimeDays: 25,
    totalScore: 4.4,
    isAbnormalLow: false,
    isTop3: true,
    moq: 1500,
    specText: '规格: 30*20*15cm, 材质: 塑料',
  },
  {
    id: 'q103',
    supplierName: '东莞XX制品',
    productName: '家居收纳盒',
    unitPrice: 4.0,
    currency: 'USD',
    leadTimeDays: 18,
    totalScore: 4.0,
    isAbnormalLow: false,
    isTop3: true,
    moq: 3000,
    specText: '规格: 30*20*15cm, 材质: 塑料',
  },
];

// 获取项目003的报价数据
const getQuotesForProject003 = () => [
  {
    id: 'q201',
    supplierName: '中山XX电子',
    productName: 'LED灯带',
    unitPrice: 2.8,
    currency: 'USD',
    leadTimeDays: 15,
    totalScore: 4.5,
    isAbnormalLow: false,
    isTop3: true,
    moq: 500,
    specText: '5米/卷, 12V, RGB',
  },
  {
    id: 'q202',
    supplierName: '深圳XX工厂',
    productName: 'LED灯带',
    unitPrice: 2.5,
    currency: 'USD',
    leadTimeDays: 20,
    totalScore: 4.3,
    isAbnormalLow: false,
    isTop3: true,
    moq: 1000,
    specText: '5米/卷, 12V, RGB',
  },
];

// 按项目分组的报价数据（可修改，供全局使用）
const getInitialQuotesByProject = () => ({
  '001': getQuotesForProject001(),
  '002': getQuotesForProject002(),
  '003': getQuotesForProject003(),
});

// 模拟 OCR 识别结果
const getMockOcrResult = () => ({
  supplierName: '广州XX贸易',
  productName: '儿童玩具车',
  specText: '尺寸: 50*30*25cm, 材质: ABS塑料',
  currency: 'CNY',
  unitPrice: 108,
  moq: 500,
  leadTimeDays: 25,
});

// 生成唯一 ID
let quoteIdCounter = 1000;
const generateQuoteId = () => {
  quoteIdCounter += 1;
  return `q_new_${quoteIdCounter}`;
};

module.exports = {
  CURRENCIES,
  SUPPLIERS,
  getInitialProjects,
  getInitialQuotesByProject,
  getMockOcrResult,
  generateQuoteId,
};
