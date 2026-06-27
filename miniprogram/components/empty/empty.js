// empty 组件 —— 当列表没有内容时显示的“空状态”提示
Component({
  properties: {
    text: {
      type: String,
      value: '暂时没有内容'
    },
    icon: {
      type: String,
      value: '📭'
    }
  }
});
