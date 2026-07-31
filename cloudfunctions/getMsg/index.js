// 云函数 getMsg：按对象+场景随机取一条话术
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()
const _ = db.command

exports.main = async (event, context) => {
  const { object, scene, excludeId } = event

  if (!object || !scene) {
    return { code: -1, msg: '缺少参数 object 或 scene' }
  }

  try {
    // 查询符合条件的消息
    let query = db.collection('messages')
      .where({
        object,
        scene,
        enabled: true
      })

    const { data } = await query.get()

    if (!data || data.length === 0) {
      return { code: -2, msg: '暂无话术数据' }
    }

    // 如果有 excludeId，排除当前消息（换一句时不重复）
    let candidates = data
    if (excludeId && data.length > 1) {
      candidates = data.filter(m => m._id !== excludeId)
    }

    // 随机取一条
    const msg = candidates[Math.floor(Math.random() * candidates.length)]

    return {
      code: 0,
      data: {
        id: msg._id,
        object: msg.object,
        scene: msg.scene,
        text: msg.text,
        sign: msg.defaultSign || ''
      }
    }
  } catch (err) {
    console.error('getMsg error:', err)
    return { code: -3, msg: '查询失败', error: err.message }
  }
}
