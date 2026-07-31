// app.js
App({
  onLaunch() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力')
      return
    }
    wx.cloud.init({
      // TODO: 在云开发控制台中查看环境 ID，填入此处
      env: 'cloud1-d0gaamvf97fbbc0e2',
      traceUser: true
    })
  },

  globalData: {
    objects: {
      parents: {
        name: '父母',
        emoji: '👪',
        desc: '报个平安、说声惦记',
        scenes: [
          { key: 'daily', name: '日常惦记' },
          { key: 'safe', name: '报平安' },
          { key: 'miss', name: '想你们了' },
          { key: 'festival', name: '节日生日' },
          { key: 'sorry', name: '道歉' }
        ]
      },
      partner: {
        name: '伴侣',
        emoji: '💞',
        desc: '和好、想念、日常甜',
        scenes: [
          { key: 'reconcile', name: '和好' },
          { key: 'miss', name: '想念' },
          { key: 'sweet', name: '日常甜' },
          { key: 'thanks', name: '感谢' }
        ]
      },
      friend: {
        name: '朋友',
        emoji: '🤝',
        desc: '鼓励、久未联系',
        scenes: [
          { key: 'encourage', name: '鼓励' },
          { key: 'longtime', name: '久未联系' },
          { key: 'thanks', name: '感谢' },
          { key: 'sorry', name: '道歉' }
        ]
      },
      self: {
        name: '自己',
        emoji: '🌿',
        desc: '和解、打气',
        scenes: [
          { key: 'reconcile', name: '和解' },
          { key: 'cheer', name: '打气' },
          { key: 'reflect', name: '反思' }
        ]
      }
    }
  }
})
