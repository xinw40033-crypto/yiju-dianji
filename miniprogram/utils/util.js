// utils/util.js

/**
 * 从云集合 messages 中随机取一条话术
 * @param {string} object - 对象 key
 * @param {string} scene - 场景 key
 * @param {string} excludeId - 排除的消息 ID（换一句时不重复）
 * @returns {Promise<{id, object, scene, text, sign}|null>}
 */
function fetchMessage(object, scene, excludeId) {
  return new Promise((resolve) => {
    wx.cloud.callFunction({
      name: 'getMsg',
      data: { object, scene, excludeId: excludeId || '' }
    }).then(res => {
      if (res.result && res.result.code === 0 && res.result.data) {
        const data = res.result.data
        resolve({
          id: data.id || '',
          object: data.object,
          scene: data.scene,
          text: data.text,
          sign: data.sign || ''
        })
      } else {
        resolve(null)
      }
    }).catch((err) => {
      console.error('fetchMessage error:', err)
      resolve(null)
    })
  })
}

module.exports = {
  fetchMessage
}
