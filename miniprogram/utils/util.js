// util.js —— 一些常用的小工具函数，页面里可以引入后直接使用

/**
 * 格式化时间，例如把日期对象变成 "2026/06/27 14:30"
 * @param {Date} date 日期对象
 */
function formatTime(date) {
  if (!(date instanceof Date)) {
    date = new Date(date);
  }
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();
  return (
    [year, month, day].map(formatNumber).join('/') +
    ' ' +
    [hour, minute].map(formatNumber).join(':')
  );
}

// 个位数前面补 0，例如 6 -> "06"
function formatNumber(n) {
  n = n.toString();
  return n[1] ? n : '0' + n;
}

/**
 * 轻提示，封装了微信原生的 wx.showToast
 * @param {string} title 提示文字
 * @param {string} icon 图标类型：success / error / none
 */
function toast(title, icon = 'none') {
  wx.showToast({ title, icon, duration: 1500 });
}

module.exports = {
  formatTime,
  formatNumber,
  toast
};
