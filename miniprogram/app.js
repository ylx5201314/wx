// app.js —— 小程序的入口文件，整个程序启动时最先运行这里
App({
  // globalData 是“全局数据”，所有页面都能读取和修改，适合存放登录信息等
  globalData: {
    userInfo: null,
    // 主题色，统一在这里修改，页面会跟着变（配合 app.wxss 中的变量使用）
    themeColor: '#3b6cff'
  },

  // 小程序启动时自动执行一次
  onLaunch() {
    // 读取本地缓存里的用户信息（如果之前保存过）
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.globalData.userInfo = userInfo;
    }

    // 记录一下当前小程序的版本，方便排查问题
    const accountInfo = wx.getAccountInfoSync ? wx.getAccountInfoSync() : null;
    if (accountInfo) {
      console.log('当前小程序版本：', accountInfo.miniProgram.envVersion);
    }
  }
});
