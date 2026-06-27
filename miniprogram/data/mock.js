// mock.js —— 示例数据
//
// 这是“假数据”，用来让小程序先有内容可以展示。
// 你完全可以直接修改下面的文字、价格、emoji 来变成你自己的内容，
// 改完保存，小程序里就会立刻看到变化。

// 首页顶部轮播图（用渐变色 + 文字代替图片，免去上传图片的麻烦）
const banners = [
  { id: 1, title: '欢迎使用你的小程序', desc: '这是一个可以随意修改的模板', color: 'linear-gradient(135deg,#3b6cff,#7aa0ff)' },
  { id: 2, title: '想加什么功能', desc: '随时告诉我，我帮你改', color: 'linear-gradient(135deg,#ff7a59,#ffb199)' },
  { id: 3, title: '内容、颜色都能换', desc: '不需要懂代码也能用', color: 'linear-gradient(135deg,#23c483,#7be0b6)' }
];

// 首页“功能入口”九宫格
const entries = [
  { id: 1, icon: '🛍️', name: '商品' },
  { id: 2, icon: '📰', name: '资讯' },
  { id: 3, icon: '🎁', name: '活动' },
  { id: 4, icon: '📞', name: '联系' },
  { id: 5, icon: '🗺️', name: '地址' },
  { id: 6, icon: '⭐', name: '收藏' },
  { id: 7, icon: '🎫', name: '优惠券' },
  { id: 8, icon: '⚙️', name: '更多' }
];

// 列表内容（首页和“发现”页都用这份数据）
const items = [
  {
    id: 101,
    title: '示例内容一：山间清晨',
    summary: '这是一段示例简介，你可以把它换成商品介绍、文章摘要或任何内容。',
    cover: '🏔️',
    tag: '推荐',
    price: '¥99',
    author: '小编',
    date: '2026-06-20',
    content: '这里是详情页的正文内容。\n\n你可以在 data/mock.js 文件里修改这段文字，也可以让我帮你接入真实的后台数据。\n\n小程序支持图文、视频、表单、地图等很多能力，想要哪种功能直接告诉我就行。'
  },
  {
    id: 102,
    title: '示例内容二：城市夜景',
    summary: '点击卡片可以进入详情页，详情页的样式同样可以自由调整。',
    cover: '🌃',
    tag: '热门',
    price: '¥199',
    author: '小编',
    date: '2026-06-21',
    content: '详情页正文示例二。\n\n每一条内容都包含标题、封面、简介、价格、正文等字段，你可以按需增减。'
  },
  {
    id: 103,
    title: '示例内容三：海边日落',
    summary: '所有文字、emoji、颜色都可以替换成你想要的样子。',
    cover: '🌅',
    tag: '新品',
    price: '¥299',
    author: '小编',
    date: '2026-06-22',
    content: '详情页正文示例三。\n\n如果你想做电商、点单、预约、展示、社区等不同类型的小程序，告诉我用途，我来帮你定制。'
  },
  {
    id: 104,
    title: '示例内容四：森林小径',
    summary: '这是第四条示例数据，用来展示列表的滚动效果。',
    cover: '🌲',
    tag: '限时',
    price: '¥159',
    author: '小编',
    date: '2026-06-23',
    content: '详情页正文示例四。\n\n喜欢的话可以点右上角分享给朋友。'
  }
];

// 根据 id 找到某一条内容（详情页会用到）
function getItemById(id) {
  return items.find((item) => String(item.id) === String(id));
}

module.exports = {
  banners,
  entries,
  items,
  getItemById
};
