// pages/scene/scene.js
const util = require('../../utils/util.js')

Page({
  data: {
    objectKey: '',
    objectName: '',
    scenes: [],
    activeScene: '',
    sceneName: '',
    currentMsg: null,
    loading: false
  },

  onLoad(options) {
    const app = getApp()
    const objectKey = options.object || 'parents'
    const objConfig = app.globalData.objects[objectKey]

    if (!objConfig) {
      wx.showToast({ title: '参数错误', icon: 'error' })
      return
    }

    wx.setNavigationBarTitle({ title: `对${objConfig.name}说` })

    this.setData({
      objectKey,
      objectName: objConfig.name,
      scenes: objConfig.scenes
    })

    if (objConfig.scenes.length > 0) {
      this.selectScene(objConfig.scenes[0].key)
    }
  },

  onSelectScene(e) {
    const key = e.currentTarget.dataset.key
    this.selectScene(key)
  },

  selectScene(sceneKey) {
    const scenes = this.data.scenes
    const sceneItem = scenes.find(s => s.key === sceneKey)

    this.setData({
      activeScene: sceneKey,
      sceneName: sceneItem ? sceneItem.name : ''
    })

    this.pickMessage()
  },

  // 取话术：从云集合随机取一条
  pickMessage() {
    const { objectKey, activeScene, currentMsg } = this.data
    const excludeId = currentMsg ? currentMsg.id : ''

    this.setData({ loading: true })

    util.fetchMessage(objectKey, activeScene, excludeId).then(msg => {
      if (!msg) {
        this.setData({ currentMsg: null, loading: false })
        wx.showToast({ title: '暂无话术', icon: 'none' })
        return
      }
      this.setData({ currentMsg: msg, loading: false })
    })
  },

  onChangeMsg() {
    this.pickMessage()
  },

  // 选这句 → 通过 globalData 传递，避免 URL 编码超长（#11 修复）
  onSelectMsg() {
    if (!this.data.currentMsg) {
      wx.showToast({ title: '请先选择场景', icon: 'none' })
      return
    }

    const app = getApp()
    const { objectKey, activeScene, objectName, sceneName } = this.data
    const msg = this.data.currentMsg

    // 存入 globalData 供 card 页读取
    app.globalData._currentMsg = {
      objectKey,
      sceneKey: activeScene,
      objectName,
      sceneName,
      text: msg.text,
      sign: msg.sign || '',
      id: msg.id || ''
    }

    wx.navigateTo({
      url: `/pages/card/card?object=${objectKey}&scene=${activeScene}`
    })
  }
})
