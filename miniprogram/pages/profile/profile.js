// “我的”个人中心
const app = getApp();

Page({
  data: {
    userInfo: null,
    // 列表菜单，可自由增删
    menus: [
      { id: 'order', icon: '📦', name: '我的订单' },
      { id: 'collect', icon: '⭐', name: '我的收藏' },
      { id: 'address', icon: '📍', name: '收货地址' },
      { id: 'service', icon: '💬', name: '联系客服' },
      { id: 'about', icon: 'ℹ️', name: '关于我们' }
    ]
  },

  onShow() {
    // 每次进入页面都同步一下登录信息
    this.setData({ userInfo: app.globalData.userInfo });
  },

  // 获取微信昵称和头像（新版授权方式）
  onChooseAvatar(e) {
    const avatarUrl = e.detail.avatarUrl;
    const userInfo = { ...(this.data.userInfo || {}), avatarUrl };
    this.saveUser(userInfo);
  },

  onNickInput(e) {
    const nickName = e.detail.value;
    const userInfo = { ...(this.data.userInfo || {}), nickName };
    this.setData({ userInfo });
  },

  // 简单的“登录”：把填写的信息保存到本地
  login() {
    const userInfo = this.data.userInfo || {};
    if (!userInfo.nickName) {
      wx.showToast({ title: '请先填写昵称', icon: 'none' });
      return;
    }
    this.saveUser(userInfo);
    wx.showToast({ title: '已保存', icon: 'success' });
  },

  saveUser(userInfo) {
    this.setData({ userInfo });
    app.globalData.userInfo = userInfo;
    wx.setStorageSync('userInfo', userInfo);
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({ userInfo: null });
          app.globalData.userInfo = null;
          wx.removeStorageSync('userInfo');
        }
      }
    });
  },

  // 点击菜单项
  onTapMenu(e) {
    const id = e.currentTarget.dataset.id;
    if (id === 'collect') {
      wx.showToast({ title: '收藏功能可让我帮你完善', icon: 'none' });
      return;
    }
    wx.showToast({ title: '点击了菜单：' + id, icon: 'none' });
  }
});
