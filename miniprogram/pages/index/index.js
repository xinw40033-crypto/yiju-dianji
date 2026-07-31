// pages/index/index.js
const util = require('../../utils/util.js')
const localMessages = require('../../utils/messages.js')

// 今日一句轮换池：按"一年中的第几天"轮转对象，每天不重样
const DAILY_POOL = [
  { object: 'parents', scene: 'daily' },
  { object: 'partner', scene: 'sweet' },
  { object: 'friend', scene: 'encourage' },
  { object: 'self', scene: 'cheer' }
]

Page({
  data: {
    objects: [],
    today: null, // { objectKey, sceneKey, objectName, sceneName, text, sign, id }
    greeting: '',
    dateText: ''
  },

  onLoad() {
    const app = getApp()
    const objectsData = app.globalData.objects

    // 构建对象列表（#12 修复：emoji 统一从 globalData 读取）
    const objects = Object.keys(objectsData).map(key => ({
      key,
      name: objectsData[key].name,
      emoji: objectsData[key].emoji,
      desc: objectsData[key].desc
    }))

    this.setData({
      objects,
      greeting: this._greeting(),
      dateText: this._postmarkDate()
    })

    this._loadTodayMsg()
  },

  // 时段问候："合身"感——它认得现在是什么时间
  _greeting() {
    const h = new Date().getHours()
    if (h < 6) return '夜深了'
    if (h < 11) return '早上好'
    if (h < 14) return '中午好'
    if (h < 18) return '下午好'
    return '晚上好'
  },

  // 邮戳日期：2026.07.31
  _postmarkDate() {
    const d = new Date()
    const m = ('0' + (d.getMonth() + 1)).slice(-2)
    const day = ('0' + d.getDate()).slice(-2)
    return `${d.getFullYear()}.${m}.${day}`
  },

  _dateKey() {
    const d = new Date()
    const m = ('0' + (d.getMonth() + 1)).slice(-2)
    const day = ('0' + d.getDate()).slice(-2)
    return `${d.getFullYear()}${m}${day}`
  },

  _dayOfYear() {
    const now = new Date()
    const yearStart = new Date(now.getFullYear(), 0, 0)
    return Math.floor((now - yearStart) / 86400000)
  },

  _loadTodayMsg() {
    const storageKey = `today_msg_${this._dateKey()}`

    // 1. 当天缓存命中：直接使用，保证"今日一句"在今天之内稳定不变
    const cached = wx.getStorageSync(storageKey)
    if (cached && cached.text) {
      this._setToday(cached)
      return
    }

    // 2. 按日期从轮换池中选对象/场景
    const dayOfYear = this._dayOfYear()
    const pick = DAILY_POOL[dayOfYear % DAILY_POOL.length]

    util.fetchMessage(pick.object, pick.scene, '').then(msg => {
      // 3. 云函数不可用时，从本地话术库按日期确定性兜底（不再硬编码单条）
      if (!msg) {
        const localList = localMessages.filter(m => m.object === pick.object && m.scene === pick.scene)
        if (localList.length > 0) {
          msg = localList[dayOfYear % localList.length]
        }
      }
      if (!msg || !msg.text) return

      const today = {
        objectKey: pick.object,
        sceneKey: pick.scene,
        text: msg.text,
        sign: msg.sign || '',
        id: msg.id || ''
      }
      wx.setStorageSync(storageKey, today)
      this._setToday(today)
    })
  },

  _setToday(today) {
    const objectsData = getApp().globalData.objects
    const objConfig = objectsData[today.objectKey]
    const sceneItem = objConfig ? objConfig.scenes.find(s => s.key === today.sceneKey) : null

    this.setData({
      today: Object.assign({}, today, {
        objectName: objConfig ? objConfig.name : '',
        sceneName: sceneItem ? sceneItem.name : ''
      })
    })
  },

  // 点击今日一句：带着这句话直达卡片编辑页（复用 scene 页的 globalData 传递机制，见 #11 修复）
  onTapToday() {
    const today = this.data.today
    if (!today) return

    const app = getApp()
    app.globalData._currentMsg = {
      objectKey: today.objectKey,
      sceneKey: today.sceneKey,
      objectName: today.objectName,
      sceneName: today.sceneName,
      text: today.text,
      sign: today.sign,
      id: today.id
    }

    wx.navigateTo({
      url: `/pages/card/card?object=${today.objectKey}&scene=${today.sceneKey}`
    })
  },

  // 长按复制今日一句
  onCopyToday() {
    const today = this.data.today
    if (!today) return
    wx.setClipboardData({ data: today.text })
  },

  onShareAppMessage() {
    return {
      title: '把这句话说给 TA — 替你说出心里的关心',
      path: '/pages/index/index'
    }
  },

  onSelectObject(e) {
    const key = e.currentTarget.dataset.key
    wx.navigateTo({
      url: `/pages/scene/scene?object=${key}`
    })
  }
})
