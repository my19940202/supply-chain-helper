const app = getApp();
const mockData = require('../../../utils/mockData');

Page({
  data: {
    projectId: '',
    step: 1,
    imageUrl: '',
    ocrLoading: false,
    formData: {
      supplierName: '',
      productName: '',
      specText: '',
      currency: 'CNY',
      unitPrice: '',
      moq: '',
      leadTimeDays: '',
    },
    currencies: mockData.CURRENCIES,
    currencyIndex: 0,
  },

  onLoad(options) {
    const projectId = options.projectId || app.globalData.currentProjectId || '001';
    this.setData({ projectId });
    app.globalData.currentProjectId = projectId;
  },

  onChooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempPath = res.tempFiles[0].tempFilePath;
        this.setData({
          imageUrl: tempPath,
          step: 1,
          ocrLoading: true,
        });
        this.simulateOcr();
      },
    });
  },

  simulateOcr() {
    setTimeout(() => {
      const ocrResult = mockData.getMockOcrResult();
      const currencyIndex = mockData.CURRENCIES.indexOf(ocrResult.currency);
      this.setData({
        ocrLoading: false,
        step: 2,
        formData: {
          supplierName: ocrResult.supplierName,
          productName: ocrResult.productName,
          specText: ocrResult.specText,
          currency: ocrResult.currency,
          unitPrice: String(ocrResult.unitPrice),
          moq: String(ocrResult.moq),
          leadTimeDays: String(ocrResult.leadTimeDays),
        },
        currencyIndex: currencyIndex >= 0 ? currencyIndex : 0,
      });
    }, 2000);
  },

  onSupplierInput(e) {
    this.setData({ 'formData.supplierName': e.detail.value });
  },

  onProductInput(e) {
    this.setData({ 'formData.productName': e.detail.value });
  },

  onSpecInput(e) {
    this.setData({ 'formData.specText': e.detail.value });
  },

  onCurrencyChange(e) {
    const idx = parseInt(e.detail.value, 10);
    const currency = mockData.CURRENCIES[idx] || 'CNY';
    this.setData({
      currencyIndex: idx,
      'formData.currency': currency,
    });
  },

  onUnitPriceInput(e) {
    this.setData({ 'formData.unitPrice': e.detail.value });
  },

  onMoqInput(e) {
    this.setData({ 'formData.moq': e.detail.value });
  },

  onLeadTimeInput(e) {
    this.setData({ 'formData.leadTimeDays': e.detail.value });
  },

  onSave() {
    const { formData, projectId } = this.data;
    if (!formData.supplierName || !formData.productName || !formData.unitPrice) {
      wx.showToast({ title: '请填写必填项：供应商、产品、单价', icon: 'none' });
      return;
    }

    const quotesByProject = app.globalData.quotesByProject || {};
    const quotes = quotesByProject[projectId] || [];
    const allPrices = [...quotes.map((q) => q.unitPrice || 0), parseFloat(formData.unitPrice) || 0];
    const avgPrice = allPrices.reduce((a, b) => a + b, 0) / allPrices.length;
    const newPrice = parseFloat(formData.unitPrice) || 0;
    const isAbnormalLow = avgPrice > 0 && newPrice < avgPrice * 0.8;

    const newQuote = {
      id: mockData.generateQuoteId(),
      supplierName: formData.supplierName,
      productName: formData.productName,
      specText: formData.specText || '',
      unitPrice: newPrice,
      currency: formData.currency,
      moq: parseInt(formData.moq, 10) || 0,
      leadTimeDays: parseInt(formData.leadTimeDays, 10) || 0,
      totalScore: 4.0 + Math.random() * 0.8,
      isAbnormalLow,
      isTop3: false,
    };
    quotes.push(newQuote);
    quotesByProject[projectId] = quotes;
    app.globalData.quotesByProject = quotesByProject;

    const projects = app.globalData.projects || [];
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      project.quoteCount = quotes.length;
      project.updatedAt = new Date().toISOString().slice(0, 10);
    }

    wx.showToast({ title: '保存成功', icon: 'success' });
    setTimeout(() => {
      wx.redirectTo({
        url: `/pages/project/detail/index?id=${projectId}`,
      });
    }, 500);
  },

  onBack() {
    wx.navigateBack();
  },
});
