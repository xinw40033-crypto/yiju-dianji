// pages/design/design.js - 言叶设计系统
Page({
  data: {
    tab: 0,
    neutrals: [
      { name: '页面底色', hex: '#F5F2ED', light: true },
      { name: '卡片白', hex: '#FFFFFF', light: true },
      { name: '辅助米', hex: '#FAF7F2', light: true },
      { name: '细线', hex: '#EFEAE3', light: true },
      { name: '边框灰', hex: '#E8E2D9', light: false },
      { name: '辅助灰', hex: '#9B9B9B', light: false },
      { name: '次级文案', hex: '#5C5C5C', light: false },
      { name: '主文案', hex: '#1A1A1A', light: false }
    ],
    typeScale: [
      { text: '言叶', size: 72, weight: 600, serif: true, spec: '72/88 · 展示标题' },
      { text: '言叶', size: 56, weight: 600, serif: true, spec: '56/72 · 页面主标' },
      { text: '页面标题', size: 40, weight: 600, serif: false, spec: '40/56 · SemiBold' },
      { text: '正文内容', size: 30, weight: 400, serif: false, spec: '30/48 · Regular' },
      { text: '辅助说明', size: 26, weight: 400, serif: false, spec: '26/40 · Regular' },
      { text: '标注文字', size: 22, weight: 400, serif: false, spec: '22/32 · Regular' }
    ]
  },

  onTab(e) {
    this.setData({ tab: Number(e.currentTarget.dataset.i) })
  },

  onEntry(e) {
    const t = e.currentTarget.dataset.tab
    if (t === 'principle') {
      wx.showToast({ title: '友好 · 清晰 · 便捷 · 一致', icon: 'none' })
      return
    }
    this.setData({ tab: Number(t) })
  }
})
