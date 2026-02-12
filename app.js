// app.js 入口
const mockData = require('./utils/mockData');

App({
    onLaunch: async function () {
        // 初始化 Promise 用于等待初始化完成
        this.globalData = this.globalData || {};
        this._resolveInit = null;
        this.initPromise = new Promise((resolve) => {
            this._resolveInit = resolve;
        });

        // MVP: 初始化 mock 数据（项目列表、报价数据）
        this.globalData.projects = mockData.getInitialProjects();
        this.globalData.quotesByProject = mockData.getInitialQuotesByProject();
        this.globalData.currentProjectId = null;

        if (wx.cloud) {
            // 初始化云开发环境 cdn和云数据库
            const wxCloud = new wx.cloud.Cloud({
                // https://juejin.cn/post/7308905139405602835
                resourceEnv: 'cloud1-5g5eyjtze161c202',
                resourceAppid: 'wx47cf005024af6c8f'
            });
            await wxCloud.init();
            const db = wxCloud.database();
            this.globalData = {
                ...this.globalData,
                wxCloud, db
            };
        }

        // 初始化完成，resolve
        if (this._resolveInit) this._resolveInit();
    },
    getInitPromise() {
        return this.initPromise;
    }
});
