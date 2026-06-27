// 发现页（带搜索 + 分类筛选的列表）
const mock = require('../../data/mock.js');

Page({
  data: {
    keyword: '',          // 搜索关键词
    tags: ['全部', '推荐', '热门', '新品', '限时'], // 顶部分类
    activeTag: '全部',     // 当前选中的分类
    items: []             // 当前展示的列表
  },

  onLoad() {
    this.allItems = mock.items; // 把全部数据保存起来，方便筛选
    this.applyFilter();
  },

  // 输入搜索关键词
  onInput(e) {
    this.setData({ keyword: e.detail.value }, () => this.applyFilter());
  },

  // 切换分类
  onTapTag(e) {
    const tag = e.currentTarget.dataset.tag;
    this.setData({ activeTag: tag }, () => this.applyFilter());
  },

  // 根据关键词和分类，过滤出要显示的内容
  applyFilter() {
    const { keyword, activeTag } = this.data;
    let list = this.allItems;

    if (activeTag !== '全部') {
      list = list.filter((item) => item.tag === activeTag);
    }
    if (keyword.trim()) {
      const kw = keyword.trim();
      list = list.filter(
        (item) => item.title.includes(kw) || item.summary.includes(kw)
      );
    }
    this.setData({ items: list });
  },

  onTapCard(e) {
    const item = e.detail.item;
    wx.navigateTo({ url: '/pages/detail/detail?id=' + item.id });
  }
});
