// pages/card/card.js
const util = require('../../utils/util.js')

Page({
  data: {
    objectKey: '',
    objectName: '',
    sceneKey: '',
    sceneName: '',
    text: '',
    defaultSign: '',
    customSign: '',
    msgId: '',
    loading: false
  },

  onLoad(options) {
    const app = getApp()
    const objectKey = options.object || 'parents'
    const sceneKey = options.scene || 'daily'
    const objConfig = app.globalData.objects[objectKey]
    const sceneItem = objConfig ? objConfig.scenes.find(s => s.key === sceneKey) : null

    const parts = []
    if (objConfig) parts.push(`给${objConfig.name}`)
    if (sceneItem) parts.push(sceneItem.name)
    const title = parts.length > 0 ? parts.join(' · ') : '话术卡片'
    wx.setNavigationBarTitle({ title })

    const stored = app.globalData._currentMsg
    if (stored && stored.objectKey === objectKey && stored.sceneKey === sceneKey) {
      this.setData({
        objectKey,
        objectName: stored.objectName || (objConfig ? objConfig.name : ''),
        sceneKey,
        sceneName: stored.sceneName || (sceneItem ? sceneItem.name : ''),
        text: stored.text,
        defaultSign: stored.sign,
        msgId: stored.id || ''
      })
      delete app.globalData._currentMsg
    } else {
      this.setData({
        objectKey,
        objectName: objConfig ? objConfig.name : '',
        sceneKey,
        sceneName: sceneItem ? sceneItem.name : ''
      })
      this._loadCloudMessage()
    }
  },

  _loadCloudMessage() {
    const { objectKey, sceneKey } = this.data
    util.fetchMessage(objectKey, sceneKey, '').then(msg => {
      if (msg) {
        this.setData({ text: msg.text, defaultSign: msg.sign || '', msgId: msg.id || '' })
      }
    })
  },

  onChangeMsg() {
    const { objectKey, sceneKey, msgId } = this.data
    this.setData({ loading: true })

    util.fetchMessage(objectKey, sceneKey, msgId).then(msg => {
      if (!msg) {
        this.setData({ loading: false })
        wx.showToast({ title: '暂无更多话术', icon: 'none' })
        return
      }
      this.setData({
        text: msg.text,
        defaultSign: msg.sign || '',
        msgId: msg.id || '',
        loading: false
      })
    })
  },

  // 改署名：格式固定 "— XXX"，最多 10 字
  onEditSign() {
    const currentSign = (this.data.customSign || this.data.defaultSign || '').replace(/^—\s*/, '')
    wx.showModal({
      title: '修改署名',
      placeholderText: '最多10个字，如"儿"、"老婆"',
      editable: true,
      content: currentSign,
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          const raw = (res.content || '').trim()
          if (raw.length > 10) {
            wx.showToast({ title: '署名最多10个字', icon: 'none' })
            return
          }
          this.setData({ customSign: raw ? `— ${raw}` : '' })
        }
      }
    })
  },

  onPreview() {
    const app = getApp()
    const { objectKey, sceneKey, text, customSign, defaultSign, objectName, sceneName } = this.data
    const sign = customSign || defaultSign

    app.globalData._previewMsg = {
      objectKey,
      sceneKey,
      objectName,
      sceneName,
      text,
      sign
    }

    wx.navigateTo({
      url: `/pages/preview/preview?object=${objectKey}`
    })
  },

  onShareAppMessage() {
    const { objectName, text, objectKey } = this.data
    const sign = this.data.customSign || this.data.defaultSign
    return {
      title: `${objectName}收到一句话`,
      path: `/pages/receiver/receiver?text=${encodeURIComponent(text)}&from=${encodeURIComponent(objectName)}&object=${objectKey}&sign=${encodeURIComponent(sign)}`
    }
  }
})
