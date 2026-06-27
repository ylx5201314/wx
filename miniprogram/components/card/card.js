// card 组件 —— 列表里每一条内容的卡片
// 在页面中这样使用：<card item="{{item}}" bind:tap="onTapCard" />
Component({
  // properties 是“从外面传进来的数据”
  properties: {
    item: {
      type: Object,
      value: {}
    }
  },

  methods: {
    // 卡片被点击时，把数据通过 tap 事件传回给页面
    onTap() {
      this.triggerEvent('tap', { item: this.data.item });
    }
  }
});
