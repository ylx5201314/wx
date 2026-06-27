// 首页逻辑
const mock = require('../../data/mock.js');

Page({
  // data 是当前页面的数据，改变它页面就会自动刷新
  data: {
    banners: [],
    entries: [],
    items: []
  },

  // 页面加载时执行一次，在这里把数据准备好
  onLoad() {
    this.setData({
      banners: mock.banners,
      entries: mock.entries,
      items: mock.items
    });
  },

  // 下拉刷新（需要在 index.json 里把 enablePullDownRefresh 设为 true 才会触发）
  onPullDownRefresh() {
    this.setData({ items: mock.items });
    wx.stopPullDownRefresh();
  },

  // 点击功能入口
  onTapEntry(e) {
    const name = e.currentTarget.dataset.name;
    // 这里先用提示代替，等你想好每个入口要做什么，告诉我即可
    wx.showToast({ title: '点击了「' + name + '」', icon: 'none' });
  },

  // 点击“发现”更多，跳到列表页（tabBar 页面要用 switchTab）
  goList() {
    wx.switchTab({ url: '/pages/list/list' });
  },

  // 点击卡片，跳转到详情页，并把内容的 id 带过去
  onTapCard(e) {
    const item = e.detail.item;
    wx.navigateTo({ url: '/pages/detail/detail?id=' + item.id });
  }
});
