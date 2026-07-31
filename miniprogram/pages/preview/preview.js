// pages/preview/preview.js

Page({
  data: {
    objectKey: '',
    text: '',
    sign: '',
    chatName: 'TA',
    avatarEmoji: '😊'
  },

  onLoad(options) {
    const app = getApp()
    const objectKey = options.object || 'parents'

    // 从 globalData 读取（#11 修复：避免 URL 传长文本）
    const stored = app.globalData._previewMsg
    if (stored && stored.objectKey === objectKey) {
      this.setData({
        objectKey,
        text: stored.text,
        sign: stored.sign || ''
      })
      delete app.globalData._previewMsg
    }

    // #12 修复：emoji 从 globalData 读取，不重复硬编码
    const objConfig = app.globalData.objects[objectKey]
    this.setData({
      chatName: objConfig ? objConfig.name : 'TA',
      avatarEmoji: objConfig ? objConfig.emoji : '😊'
    })
  },

  // 微信原生转发给好友
  onShareAppMessage() {
    const { objectKey, text, sign } = this.data
    const app = getApp()
    const objConfig = app.globalData.objects[objectKey]

    return {
      title: `${objConfig ? objConfig.name : '朋友'}收到一句话`,
      path: `/pages/receiver/receiver?text=${encodeURIComponent(text)}&from=${encodeURIComponent(objConfig ? objConfig.name : '朋友')}&object=${objectKey}&sign=${encodeURIComponent(sign)}`,
      imageUrl: ''
    }
  },

  // #9 修复：生成图片保存（canvas 实现）
  onSaveImage() {
    const { text, sign, chatName } = this.data
    const query = wx.createSelectorQuery()
    query.select('#shareCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (!res[0]) {
          wx.showToast({ title: '画布初始化失败', icon: 'none' })
          return
        }
        const canvas = res[0].node
        const ctx = canvas.getContext('2d')
        const dpr = wx.getWindowInfo().pixelRatio || 2

        // 设置画布尺寸
        const width = 640
        const height = 960
        canvas.width = width * dpr
        canvas.height = height * dpr
        ctx.scale(dpr, dpr)

        // 背景：暖纸渐变（书信系统）
        const bgGrad = ctx.createLinearGradient(0, 0, width, height)
        bgGrad.addColorStop(0, '#f8f4eb')
        bgGrad.addColorStop(1, '#f3eddf')
        ctx.fillStyle = bgGrad
        ctx.fillRect(0, 0, width, height)

        // 卡片背景：信笺白
        const cardX = 40, cardY = 180, cardW = width - 80, cardH = 420
        ctx.fillStyle = '#fffdf8'
        ctx.shadowColor = 'rgba(96,80,52,0.10)'
        ctx.shadowBlur = 20
        ctx.shadowOffsetY = 8
        this._roundRect(ctx, cardX, cardY, cardW, cardH, 24)
        ctx.fill()
        ctx.shadowColor = 'transparent'

        // 卡片边框：暖描边
        ctx.strokeStyle = '#e9e0cd'
        ctx.lineWidth = 1.5
        this._roundRect(ctx, cardX, cardY, cardW, cardH, 24)
        ctx.stroke()

        // 标题：朱砂
        ctx.fillStyle = '#b23a30'
        ctx.font = 'bold 22px "PingFang SC", sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(`${chatName} 给你留了一句话`, width / 2, 140)

        // 火漆印「寄」
        const sealX = width / 2, sealY = cardY + 70, sealR = 30
        const sealGrad = ctx.createRadialGradient(sealX - 8, sealY - 8, 4, sealX, sealY, sealR)
        sealGrad.addColorStop(0, '#cd5a4c')
        sealGrad.addColorStop(0.62, '#a33227')
        sealGrad.addColorStop(1, '#8a2a20')
        ctx.fillStyle = sealGrad
        ctx.beginPath()
        ctx.arc(sealX, sealY, sealR, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#ffffff'
        ctx.font = '24px "Songti SC", "SimSun", serif'
        ctx.textBaseline = 'middle'
        ctx.fillText('寄', sealX, sealY)
        ctx.textBaseline = 'alphabetic'

        // 话术正文（自动换行）：墨色宋体
        ctx.fillStyle = '#2e2c28'
        ctx.font = '500 28px "Songti SC", "SimSun", "PingFang SC", serif'
        ctx.textAlign = 'center'
        const displayText = `“${text}”`
        this._wrapText(ctx, displayText, width / 2, cardY + 140, cardW - 60, 48)

        // 署名：淡墨
        if (sign) {
          ctx.fillStyle = '#a39a87'
          ctx.font = '20px "Songti SC", "SimSun", "PingFang SC", serif'
          ctx.textAlign = 'center'
          ctx.fillText(sign, width / 2, cardY + cardH - 30)
        }

        // 底部来源
        ctx.fillStyle = '#a39a87'
        ctx.font = '18px "PingFang SC", sans-serif'
        ctx.fillText('来自「把这句话说给 TA」', width / 2, cardY + cardH + 80)

        // 导出图片
        setTimeout(() => {
          wx.canvasToTempFilePath({
            canvas,
            width: width * dpr,
            height: height * dpr,
            destWidth: width * dpr,
            destHeight: height * dpr,
            fileType: 'png',
            success: (tmpRes) => {
              wx.saveImageToPhotosAlbum({
                filePath: tmpRes.tempFilePath,
                success: () => {
                  wx.showToast({ title: '已保存到相册', icon: 'success' })
                },
                fail: (err) => {
                  if (err.errMsg.includes('auth deny') || err.errMsg.includes('authorize')) {
                    wx.showModal({
                      title: '需要授权',
                      content: '请在设置中允许保存图片到相册',
                      confirmText: '去设置',
                      success: (res) => {
                        if (res.confirm) wx.openSetting()
                      }
                    })
                  } else {
                    wx.showToast({ title: '保存失败', icon: 'none' })
                  }
                }
              })
            },
            fail: () => {
              wx.showToast({ title: '图片生成失败', icon: 'none' })
            }
          })
        }, 300)
      })
  },

  // canvas 辅助：圆角矩形
  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.arcTo(x + w, y, x + w, y + h, r)
    ctx.arcTo(x + w, y + h, x, y + h, r)
    ctx.arcTo(x, y + h, x, y, r)
    ctx.arcTo(x, y, x + w, y, r)
    ctx.closePath()
  },

  // canvas 辅助：自动换行文字
  _wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = text.split('')
    let line = ''
    let currentY = y
    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i]
      const metrics = ctx.measureText(testLine)
      if (metrics.width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, currentY)
        line = chars[i]
        currentY += lineHeight
      } else {
        line = testLine
      }
    }
    ctx.fillText(line, x, currentY)
  }
})
