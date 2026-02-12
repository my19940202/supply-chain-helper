const app = getApp();

Page({
  data: {
    projectId: '',
  },

  onLoad(options) {
    const projectId = options.projectId || app.globalData.currentProjectId || '001';
    this.setData({ projectId });
    app.globalData.currentProjectId = projectId;
  },

  onPhotoEntry() {
    const { projectId } = this.data;
    wx.navigateTo({
      url: `/pages/quote/create-photo/index?projectId=${projectId}`,
    });
  },

  onVoiceEntry() {
    wx.showToast({ title: 'MVP 暂不支持语音录入', icon: 'none' });
  },

  onManualEntry() {
    wx.showToast({ title: 'MVP 暂不支持手工录入', icon: 'none' });
  },

  onBack() {
    const pages = getCurrentPages();
    if (pages.length > 1) {
      wx.navigateBack();
    } else {
      wx.switchTab({ url: '/pages/project/list/index' });
    }
  },
});
