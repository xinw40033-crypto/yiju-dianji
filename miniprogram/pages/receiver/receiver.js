// pages/receiver/receiver.js
Page({
  data: {
    fromName: '朋友',
    text: '',
    sign: '',
    object: ''
  },

  onLoad(options) {
    const text = decodeURIComponent(options.text || '')
    const from = decodeURIComponent(options.from || '朋友')
    const object = options.object || ''
    const sign = decodeURIComponent(options.sign || '')

    wx.setNavigationBarTitle({ title: `来自 ${from} 的留言` })

    this.setData({
      fromName: from,
      text,
      sign,
      object
    })
  },

  onShareAppMessage() {
    return {
      title: '我也想把这句话，说给你听',
      path: '/pages/index/index'
    }
  },

  // #10 修复：用 reLaunch 清空页面栈，避免返回键回到接收页
  onReply() {
    wx.reLaunch({
      url: '/pages/index/index'
    })
  }
})
