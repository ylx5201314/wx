// 详情页逻辑
const mock = require('../../data/mock.js');

Page({
  data: {
    item: null,
    collected: false // 是否已收藏
  },

  // onLoad 的参数 options 里能拿到上个页面传过来的 id
  onLoad(options) {
    const item = mock.getItemById(options.id);
    this.setData({ item });

    // 读取本地是否收藏过这条内容
    const collectedIds = wx.getStorageSync('collectedIds') || [];
    this.setData({ collected: collectedIds.includes(Number(options.id)) });
  },

  // 收藏 / 取消收藏
  toggleCollect() {
    const id = this.data.item.id;
    let collectedIds = wx.getStorageSync('collectedIds') || [];
    if (collectedIds.includes(id)) {
      collectedIds = collectedIds.filter((x) => x !== id);
      this.setData({ collected: false });
      wx.showToast({ title: '已取消收藏', icon: 'none' });
    } else {
      collectedIds.push(id);
      this.setData({ collected: true });
      wx.showToast({ title: '已收藏', icon: 'success' });
    }
    wx.setStorageSync('collectedIds', collectedIds);
  },

  // 主按钮（示例：联系/购买/咨询，按需求修改）
  onPrimary() {
    wx.showModal({
      title: '提示',
      content: '这是示例按钮。想让它做什么（拨打电话、提交订单、跳转客服…）告诉我即可。',
      showCancel: false
    });
  },

  // 允许用户把这个页面分享给微信好友
  onShareAppMessage() {
    return {
      title: this.data.item ? this.data.item.title : '分享给你',
      path: '/pages/detail/detail?id=' + (this.data.item ? this.data.item.id : '')
    };
  }
});
