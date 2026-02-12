const app = getApp();

Page({
  data: {
    projectId: '',
    project: null,
    allQuotes: [],
    top3Quotes: [],
    currentTab: 0,
    sortBy: 'totalScore',
    sortOptions: [
      { label: '按总分', value: 'totalScore' },
      { label: '按单价', value: 'price' },
      { label: '按交期', value: 'leadTime' },
    ],
  },

  onLoad(options) {
    const projectId = options.id || '001';
    this.setData({ projectId });
    this.loadProjectAndQuotes();
  },

  onShow() {
    // 从创建报价页返回时刷新
    if (this.data.projectId && app.globalData.quotesByProject) {
      this.loadProjectAndQuotes();
    }
  },

  loadProjectAndQuotes() {
    const { projectId } = this.data;
    const projects = app.globalData.projects || [];
    const quotesByProject = app.globalData.quotesByProject || {};
    const project = projects.find((p) => p.id === projectId) || null;
    let quotes = quotesByProject[projectId] || [];

    quotes = this.sortQuotes([...quotes], this.data.sortBy);
    const top3Quotes = quotes.filter((q) => q.isTop3).slice(0, 3);
    if (top3Quotes.length === 0 && quotes.length > 0) {
      const sorted = [...quotes].sort((a, b) => (b.totalScore || 0) - (a.totalScore || 0));
      top3Quotes.push(...sorted.slice(0, 3));
    }

    this.setData({
      project,
      allQuotes: quotes,
      top3Quotes,
    });
  },

  sortQuotes(quotes, sortBy) {
    return quotes.sort((a, b) => {
      if (sortBy === 'totalScore') {
        return (b.totalScore || 0) - (a.totalScore || 0);
      }
      if (sortBy === 'price') {
        return (a.unitPrice || 0) - (b.unitPrice || 0);
      }
      if (sortBy === 'leadTime') {
        return (a.leadTimeDays || 999) - (b.leadTimeDays || 999);
      }
      return 0;
    });
  },

  onTabChange(e) {
    this.setData({ currentTab: e.detail.value });
  },

  onSortChange(e) {
    const sortBy = e.detail.value;
    const quotes = this.sortQuotes([...this.data.allQuotes], sortBy);
    const top3Quotes = quotes.filter((q) => q.isTop3).slice(0, 3);
    if (top3Quotes.length === 0 && quotes.length > 0) {
      top3Quotes.push(...quotes.slice(0, 3));
    }
    this.setData({
      sortBy,
      allQuotes: quotes,
      top3Quotes,
    });
  },

  onQuoteTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.showToast({ title: '报价详情页 MVP 暂未实现', icon: 'none' });
  },

  onAddQuote() {
    const { projectId } = this.data;
    app.globalData.currentProjectId = projectId;
    wx.navigateTo({
      url: `/pages/quote/create/index?projectId=${projectId}`,
    });
  },

  onBack() {
    wx.navigateBack();
  },

  onGenerateOrder() {
    wx.showToast({ title: '生成报价单 MVP 暂未实现', icon: 'none' });
  },

  getDisplayQuotes() {
    return this.data.currentTab === 0 ? this.data.allQuotes : this.data.top3Quotes;
  },
});
