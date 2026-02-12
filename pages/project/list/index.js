const app = getApp();

Page({
  data: {
    projects: [],
    searchKeyword: '',
    showAddDialog: false,
    newProjectName: '',
    newProjectClient: '',
  },

  onLoad() {
    this.loadProjects();
  },

  onShow() {
    // 从详情页返回时刷新列表
    if (app.globalData.projects) {
      this.loadProjects();
    }
  },

  loadProjects() {
    const projects = app.globalData.projects || [];
    this.setData({ projects });
  },

  onSearch(e) {
    this.setData({ searchKeyword: e.detail.value });
    // MVP: 暂不实现真实搜索，UI展示
  },

  onProjectTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/project/detail/index?id=${id}`,
    });
  },

  onAddProject() {
    this.setData({
      showAddDialog: true,
      newProjectName: '',
      newProjectClient: '',
    });
  },

  onCloseAddDialog() {
    this.setData({ showAddDialog: false });
  },

  onConfirmAddDialog() {
    const { newProjectName } = this.data;
    if (!newProjectName || !newProjectName.trim()) {
      wx.showToast({ title: '请输入项目名称', icon: 'none' });
      return;
    }

    const projects = app.globalData.projects || [];
    const quotesByProject = app.globalData.quotesByProject || {};
    const newId = String(projects.length + 1).padStart(3, '0');
    const now = new Date().toISOString().slice(0, 10);

    const newProject = {
      id: newId,
      name: newProjectName.trim(),
      clientName: this.data.newProjectClient.trim() || '',
      quoteCount: 0,
      updatedAt: now,
      hasTop3: false,
      createdAt: now,
    };

    projects.unshift(newProject);
    quotesByProject[newId] = [];
    app.globalData.projects = projects;
    app.globalData.quotesByProject = quotesByProject;

    this.setData({
      projects,
      showAddDialog: false,
      newProjectName: '',
      newProjectClient: '',
    });
    wx.showToast({ title: '创建成功', icon: 'success' });
  },

  // 支持页面分享功能
  onShareAppMessage() {
    return {
      title: '比价项目管理',
      path: '/pages/project/list/index'
    };
  },

  onNameInput(e) {
    this.setData({ newProjectName: e.detail.value });
  },

  onClientInput(e) {
    this.setData({ newProjectClient: e.detail.value });
  },
});
