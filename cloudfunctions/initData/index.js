// 云函数 initData：初始化话术数据到云数据库
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

// 内置话术数据（与本地 messages.js 保持一致）
const messages = [
  // 父母 - 日常惦记
  { object: 'parents', scene: 'daily', text: '妈，今天降温了，多穿一件外套。', defaultSign: '— 惦记你的人', enabled: true },
  { object: 'parents', scene: 'daily', text: '爸，少抽点烟，你的健康比什么都重要。', defaultSign: '— 想让你多陪我几年', enabled: true },
  { object: 'parents', scene: 'daily', text: '你们吃饭了吗？别总凑合，对自己好一点。', defaultSign: '— 远方的牵挂', enabled: true },
  { object: 'parents', scene: 'daily', text: '最近腰还疼吗？记得去做理疗，别硬扛着。', defaultSign: '— 一直记挂着', enabled: true },
  { object: 'parents', scene: 'daily', text: '今天天气特别好，想着你们那边是不是也晴天。', defaultSign: '— 随时惦记', enabled: true },
  // 父母 - 报平安
  { object: 'parents', scene: 'safe', text: '妈，我在这边挺好的，你们别太操心，记得按时吃饭。', defaultSign: '— 想对爸妈说的', enabled: true },
  { object: 'parents', scene: 'safe', text: '爸，工作挺顺利的，别担心。你们照顾好自己就行。', defaultSign: '— 一切都好', enabled: true },
  { object: 'parents', scene: 'safe', text: '我刚吃完饭，今天吃的还不错。你们也早点吃。', defaultSign: '— 让你们放心', enabled: true },
  { object: 'parents', scene: 'safe', text: '放心吧，我都安排好了，不用担心我，你们注意身体。', defaultSign: '— 报个平安', enabled: true },
  { object: 'parents', scene: 'safe', text: '这个月工资发了，够用的。你们别省着，该花就花。', defaultSign: '— 不用担心', enabled: true },
  // 父母 - 想你们了
  { object: 'parents', scene: 'miss', text: '妈，突然特别想吃你做的红烧肉。', defaultSign: '— 想家了', enabled: true },
  { object: 'parents', scene: 'miss', text: '爸，小时候你总带我散步，现在好想再走一次。', defaultSign: '— 想念', enabled: true },
  { object: 'parents', scene: 'miss', text: '今天路过一个公园，看到一家三口的背影，想你们了。', defaultSign: '— 远方', enabled: true },
  { object: 'parents', scene: 'miss', text: '你们最近好吗？我挺想回家的，等我忙完这阵子。', defaultSign: '— 盼着重逢', enabled: true },
  { object: 'parents', scene: 'miss', text: '梦里又回到了小时候的院子，你们都在，真好。', defaultSign: '— 梦里都想', enabled: true },
  // 父母 - 节日生日
  { object: 'parents', scene: 'festival', text: '生日快乐！愿你健健康康，每天都开开心心的。', defaultSign: '— 最深的祝福', enabled: true },
  { object: 'parents', scene: 'festival', text: '妈妈，母亲节快乐。谢谢你把我养大，辛苦了。', defaultSign: '— 永远爱你', enabled: true },
  { object: 'parents', scene: 'festival', text: '爸爸，父亲节快乐。你一直是我最敬佩的人。', defaultSign: '— 你的孩子', enabled: true },
  { object: 'parents', scene: 'festival', text: '过年好！今年我一定回家，给你们带好吃的。', defaultSign: '— 盼团圆', enabled: true },
  { object: 'parents', scene: 'festival', text: '中秋了，月亮很圆，但没有你们在身边圆满。', defaultSign: '— 每逢佳节倍思亲', enabled: true },
  // 父母 - 道歉
  { object: 'parents', scene: 'sorry', text: '上次说话太冲了，对不起，我不是那个意思。', defaultSign: '— 后悔了', enabled: true },
  { object: 'parents', scene: 'sorry', text: '妈，我不该嫌你唠叨。你是为我好，我知道的。', defaultSign: '— 想通了', enabled: true },
  { object: 'parents', scene: 'sorry', text: '爸，这些年让你操心了。以后我会更懂事。', defaultSign: '— 长大了', enabled: true },
  { object: 'parents', scene: 'sorry', text: '对不起，总是说忙，很少打电话回去。其实心里一直惦记。', defaultSign: '— 很抱歉', enabled: true },
  // 伴侣 - 和好
  { object: 'partner', scene: 'reconcile', text: '我们别吵了好不好，我不该说那些话。', defaultSign: '— 知道错了', enabled: true },
  { object: 'partner', scene: 'reconcile', text: '对不起，让你难过了。你比面子重要多了。', defaultSign: '— 想和好', enabled: true },
  { object: 'partner', scene: 'reconcile', text: '我想了很久，是我太固执了。我们好好聊聊好吗？', defaultSign: '— 放下面子', enabled: true },
  { object: 'partner', scene: 'reconcile', text: '不管谁对谁错，你开心最重要。我认输。', defaultSign: '— 爱你', enabled: true },
  { object: 'partner', scene: 'reconcile', text: '我们和好吧，没有你聊天的夜晚太难熬了。', defaultSign: '— 等你', enabled: true },
  // 伴侣 - 想念
  { object: 'partner', scene: 'miss', text: '才分开几个小时，又开始想你了。', defaultSign: '— 黏人的我', enabled: true },
  { object: 'partner', scene: 'miss', text: '看到好笑的段子第一个想分享给你，这就是想你吧。', defaultSign: '— 随时都在想', enabled: true },
  { object: 'partner', scene: 'miss', text: '你今天忙吗？不忙的话，我想听听你的声音。', defaultSign: '— 想你了', enabled: true },
  { object: 'partner', scene: 'miss', text: '刚才一阵风吹过来，暖暖的，像你抱住我的感觉。', defaultSign: '— 想抱你', enabled: true },
  { object: 'partner', scene: 'miss', text: '每次看到好吃的店就想带你来。你是我在一切美好里的联想。', defaultSign: '— 处处都有你', enabled: true },
  // 伴侣 - 日常甜
  { object: 'partner', scene: 'sweet', text: '跟你在一起的日子，连吵架都觉得有意思。', defaultSign: '— 觉得你真好', enabled: true },
  { object: 'partner', scene: 'sweet', text: '你知道嘛，认识你之后，我觉得所有情歌都在唱我们。', defaultSign: '— 甜甜的', enabled: true },
  { object: 'partner', scene: 'sweet', text: '谢谢你愿意陪我这个不太会说话的人。', defaultSign: '— 心里有你', enabled: true },
  { object: 'partner', scene: 'sweet', text: '今天也想跟你说：你是我最好的选择。', defaultSign: '— 每一天', enabled: true },
  { object: 'partner', scene: 'sweet', text: '你笑起来真的好看。不笑也好看。总之都好看。', defaultSign: '— 真心话', enabled: true },
  // 伴侣 - 感谢
  { object: 'partner', scene: 'thanks', text: '谢谢你一直在，在我最难的时候没放弃我。', defaultSign: '— 记在心里', enabled: true },
  { object: 'partner', scene: 'thanks', text: '跟你在一起，我变成了更好的人。谢谢你。', defaultSign: '— 因为你', enabled: true },
  { object: 'partner', scene: 'thanks', text: '谢谢你包容我的小脾气，我真的很幸运。', defaultSign: '— 珍惜你', enabled: true },
  { object: 'partner', scene: 'thanks', text: '认识你是我这辈子最好的运气。谢谢你出现在我生命里。', defaultSign: '— 感恩', enabled: true },
  // 朋友 - 鼓励
  { object: 'friend', scene: 'encourage', text: '别怕，你比你以为的要强得多。我相信你。', defaultSign: '— 永远支持你', enabled: true },
  { object: 'friend', scene: 'encourage', text: '低谷是暂时的，你熬过去就是上坡路。加油！', defaultSign: '— 挺你', enabled: true },
  { object: 'friend', scene: 'encourage', text: '不用急，慢慢来，你已经很棒了。', defaultSign: '— 别给自己太大压力', enabled: true },
  { object: 'friend', scene: 'encourage', text: '想跟你说一句：不管结果如何，你都已经很努力了。', defaultSign: '— 看在眼里', enabled: true },
  { object: 'friend', scene: 'encourage', text: '扛不住的时候跟我说，我随时都在。', defaultSign: '— 你的后盾', enabled: true },
  // 朋友 - 久未联系
  { object: 'friend', scene: 'longtime', text: '好久没联系了，最近怎么样？找个时间聚聚吧。', defaultSign: '— 老朋友', enabled: true },
  { object: 'friend', scene: 'longtime', text: '翻到以前的合照了，好怀念那时候啊。你呢？', defaultSign: '— 想你了', enabled: true },
  { object: 'friend', scene: 'longtime', text: '虽然不常联系，但一直惦记你。有空聊聊？', defaultSign: '— 老友的惦记', enabled: true },
  { object: 'friend', scene: 'longtime', text: '最近忙什么呢？有空出来吃个饭，我想听你讲讲。', defaultSign: '— 想见面', enabled: true },
  { object: 'friend', scene: 'longtime', text: '没什么事，就是想跟你说一声：我还在。', defaultSign: '— 友谊不变', enabled: true },
  // 朋友 - 感谢
  { object: 'friend', scene: 'thanks', text: '上次的事谢谢你了，没有你我真不知道怎么办。', defaultSign: '— 记你一份情', enabled: true },
  { object: 'friend', scene: 'thanks', text: '认识你这么多年，谢谢你一直在。', defaultSign: '— 真朋友', enabled: true },
  { object: 'friend', scene: 'thanks', text: '有些人是生命里的光，你就是。谢谢。', defaultSign: '— 致老友', enabled: true },
  { object: 'friend', scene: 'thanks', text: '谢谢你听我发了那么多牢骚，有你这样的朋友真好。', defaultSign: '— 感恩有你', enabled: true },
  // 朋友 - 道歉
  { object: 'friend', scene: 'sorry', text: '上次是我不对，说话没过脑子，别往心里去。', defaultSign: '— 抱歉', enabled: true },
  { object: 'friend', scene: 'sorry', text: '那件事我想了很久，确实是我的问题。对不起。', defaultSign: '— 认真道歉', enabled: true },
  { object: 'friend', scene: 'sorry', text: '我这个人嘴笨，说错话你别介意，心里其实很在乎你这个朋友。', defaultSign: '— 真心话', enabled: true },
  // 自己 - 和解
  { object: 'self', scene: 'reconcile', text: '别对自己那么苛刻了。你已经做得够好了。', defaultSign: '— 写给亲爱的自己', enabled: true },
  { object: 'self', scene: 'reconcile', text: '允许自己不完美，允许偶尔犯错。这才是成长。', defaultSign: '— 跟自己和解', enabled: true },
  { object: 'self', scene: 'reconcile', text: '那些遗憾就留在昨天吧，今天的你值得被善待。', defaultSign: '— 放下吧', enabled: true },
  { object: 'self', scene: 'reconcile', text: '你不必讨好所有人，包括你自己。做真实的你就够了。', defaultSign: '— 放过自己', enabled: true },
  { object: 'self', scene: 'reconcile', text: '以前的事，就让它过去吧。你已经不是那时的你了。', defaultSign: '— 向前看', enabled: true },
  // 自己 - 打气
  { object: 'self', scene: 'cheer', text: '新的一天，别怕，你比昨天更强。', defaultSign: '— 加油鸭', enabled: true },
  { object: 'self', scene: 'cheer', text: '再坚持一下，好消息可能就在路上。', defaultSign: '— 相信未来', enabled: true },
  { object: 'self', scene: 'cheer', text: '你的努力不会白费，时间会给你答案。', defaultSign: '— 静待花开', enabled: true },
  { object: 'self', scene: 'cheer', text: '就算全世界都催你，也要记得给自己留一点时间。', defaultSign: '— 慢慢来', enabled: true },
  { object: 'self', scene: 'cheer', text: '今天的辛苦，都是明天的故事。继续走吧。', defaultSign: '— 给勇敢的自己', enabled: true },
  { object: 'self', scene: 'cheer', text: '不管别人怎么看，你在我眼里已经很棒了——来自未来的你。', defaultSign: '— 未来可期', enabled: true },
  // 自己 - 反思
  { object: 'self', scene: 'reflect', text: '停下来想想，最近的你，快乐吗？', defaultSign: '— 问自己', enabled: true },
  { object: 'self', scene: 'reflect', text: '别只顾着赶路，忘了为什么出发。', defaultSign: '— 回头看看', enabled: true },
  { object: 'self', scene: 'reflect', text: '有些事放下不是认输，是给自己新的开始。', defaultSign: '— 释然', enabled: true },
  { object: 'self', scene: 'reflect', text: '你不需要活成别人期待的样子，你只需要是你。', defaultSign: '— 致真实的自己', enabled: true },

  // ========== 以下为新增 50 条 ==========

  // 父母 - 日常惦记（+3）
  { object: 'parents', scene: 'daily', text: '妈，早上出门记得带把伞，天气预报说有雨。', defaultSign: '— 替你看着天气', enabled: true },
  { object: 'parents', scene: 'daily', text: '爸，别总熬夜看手机，眼睛受不了。早点休息。', defaultSign: '— 心疼你', enabled: true },
  { object: 'parents', scene: 'daily', text: '你们别总舍不得花钱，想吃什么就买，身体健康最重要。', defaultSign: '— 希望你们好好的', enabled: true },

  // 父母 - 报平安（+3）
  { object: 'parents', scene: 'safe', text: '妈，我昨晚睡得特别好，今天精神满满。你放心。', defaultSign: '— 睡得香', enabled: true },
  { object: 'parents', scene: 'safe', text: '爸，天冷了我已经拿出厚被子了，不用惦记我。', defaultSign: '— 都准备好了', enabled: true },
  { object: 'parents', scene: 'safe', text: '我最近胃口挺好的，每天按时吃饭，你们也别忘了。', defaultSign: '— 都好好的', enabled: true },

  // 父母 - 想你们了（+3）
  { object: 'parents', scene: 'miss', text: '妈，今天逛超市看到你喜欢吃的那种饼干，突然好想家。', defaultSign: '— 看到什么都想你', enabled: true },
  { object: 'parents', scene: 'miss', text: '爸，院子里的那棵树开花了吗？小时候你总在那树下教我写字。', defaultSign: '— 想那段时光', enabled: true },
  { object: 'parents', scene: 'miss', text: '刚才听到一首老歌，是小时候家里常放的那首，眼眶突然就湿了。', defaultSign: '— 想你们了', enabled: true },

  // 父母 - 节日生日（+3）
  { object: 'parents', scene: 'festival', text: '新年快乐！爸妈你们辛苦了又一年，今年换我多照顾你们。', defaultSign: '— 新年愿望', enabled: true },
  { object: 'parents', scene: 'festival', text: '妈，今天你最大，别干活了，好好歇一天。生日快乐。', defaultSign: '— 今天你休息', enabled: true },
  { object: 'parents', scene: 'festival', text: '端午节安康！记得吃粽子，甜的我给你们寄回去了。', defaultSign: '— 甜甜的给你', enabled: true },

  // 父母 - 道歉（+4）
  { object: 'parents', scene: 'sorry', text: '上次打电话语气不好，是因为工作压力大，不是对你们生气。对不起。', defaultSign: '— 不该迁怒', enabled: true },
  { object: 'parents', scene: 'sorry', text: '妈，你说的话我后来想了想，你是对的，是我太犟了。', defaultSign: '— 想明白了', enabled: true },
  { object: 'parents', scene: 'sorry', text: '爸，以前总觉得你管得严，现在才知道都是为我好。对不起。', defaultSign: '— 现在懂了', enabled: true },
  { object: 'parents', scene: 'sorry', text: '好长时间没打电话了，不是不想你们，是不知道怎么开口。对不起。', defaultSign: '— 心里有愧', enabled: true },

  // 伴侣 - 和好（+3）
  { object: 'partner', scene: 'reconcile', text: '我错了，当时不该说那么重的话。你不是那样的人，我知道。', defaultSign: '— 收回那些话', enabled: true },
  { object: 'partner', scene: 'reconcile', text: '冷静下来想了想，你说的有道理。我们别闹了，好不好？', defaultSign: '— 听你的', enabled: true },
  { object: 'partner', scene: 'reconcile', text: '我不想赢这场争吵，我只想赢回你。', defaultSign: '— 你比输赢重要', enabled: true },

  // 伴侣 - 想念（+3）
  { object: 'partner', scene: 'miss', text: '刚下了一场雨，空气很好，可惜你不在身边，不然可以一起走走。', defaultSign: '— 想你陪着我', enabled: true },
  { object: 'partner', scene: 'miss', text: '我今天一个人吃了你最爱吃的那家店，下次一定要带你来。', defaultSign: '— 留着下次', enabled: true },
  { object: 'partner', scene: 'miss', text: '翻手机看到你的照片，笑着笑着就开始想你了。', defaultSign: '— 看着你就想', enabled: true },

  // 伴侣 - 日常甜（+3）
  { object: 'partner', scene: 'sweet', text: '别人都说我运气好，其实我知道，是我用心选了你。', defaultSign: '— 选对了你', enabled: true },
  { object: 'partner', scene: 'sweet', text: '跟你在一起，无聊的事也变得好玩。你就是我的开心果。', defaultSign: '— 有你就不无聊', enabled: true },
  { object: 'partner', scene: 'sweet', text: '我这个人不太会表达，但心里每天都在说：我喜欢你。', defaultSign: '— 每天都在', enabled: true },

  // 伴侣 - 感谢（+3）
  { object: 'partner', scene: 'thanks', text: '谢谢你在我最低谷的时候，没有松手。', defaultSign: '— 谢谢你没走', enabled: true },
  { object: 'partner', scene: 'thanks', text: '因为你，我开始喜欢这个世界了。谢谢你。', defaultSign: '— 因为你', enabled: true },
  { object: 'partner', scene: 'thanks', text: '每次我说"算了"的时候，你都没有真的算了。谢谢你一直陪着我。', defaultSign: '— 谢谢你的坚持', enabled: true },

  // 朋友 - 鼓励（+3）
  { object: 'friend', scene: 'encourage', text: '累了就歇一歇，但别放弃。我相信你能熬过去的。', defaultSign: '— 别倒下', enabled: true },
  { object: 'friend', scene: 'encourage', text: '你已经比大多数人勇敢了，只是你自己没发现。', defaultSign: '— 你很棒', enabled: true },
  { object: 'friend', scene: 'encourage', text: '结果没出来之前，一切皆有可能。别提前认输。', defaultSign: '— 别放弃', enabled: true },

  // 朋友 - 久未联系（+3）
  { object: 'friend', scene: 'longtime', text: '今天路过我们以前常去的那家店，突然想起你了。最近在干嘛？', defaultSign: '— 想起你', enabled: true },
  { object: 'friend', scene: 'longtime', text: '不是不想联系你，是总想着下次再聊。这次我主动了。', defaultSign: '— 我主动了', enabled: true },
  { object: 'friend', scene: 'longtime', text: '我们好像很久没说过废话了，今天有空吗？聊五毛钱的。', defaultSign: '— 聊废话', enabled: true },

  // 朋友 - 感谢（+3）
  { object: 'friend', scene: 'thanks', text: '我这个人朋友不多，但有你，我很满足。', defaultSign: '— 够了', enabled: true },
  { object: 'friend', scene: 'thanks', text: '谢谢你从不嫌我烦，愿意听我重复说那些事。', defaultSign: '— 谢谢你不烦', enabled: true },
  { object: 'friend', scene: 'thanks', text: '有句话一直没说：你对我很重要，比你知道的还重要。', defaultSign: '— 心里话', enabled: true },

  // 朋友 - 道歉（+3）
  { object: 'friend', scene: 'sorry', text: '那件事我后来想了很久，是我的问题。向你道歉。', defaultSign: '— 认真道歉', enabled: true },
  { object: 'friend', scene: 'sorry', text: '我不是故意的，但伤害已经造成了。对不起，你原谅不原谅我都理解。', defaultSign: '— 理解你', enabled: true },
  { object: 'friend', scene: 'sorry', text: '我不该在别人面前说那些话，是我的错。对不起。', defaultSign: '— 是我的错', enabled: true },

  // 自己 - 和解（+4）
  { object: 'self', scene: 'reconcile', text: '你不需要什么都做到最好，普通一点，也没关系。', defaultSign: '— 普通也好', enabled: true },
  { object: 'self', scene: 'reconcile', text: '别拿自己和别人比，你有你自己的节奏。', defaultSign: '— 你的节奏', enabled: true },
  { object: 'self', scene: 'reconcile', text: '过去犯的错，不是你现在的错。放过自己吧。', defaultSign: '— 别再自责', enabled: true },
  { object: 'self', scene: 'reconcile', text: '你值得被爱，也值得被自己温柔以待。', defaultSign: '— 你值得', enabled: true },

  // 自己 - 打气（+3）
  { object: 'self', scene: 'cheer', text: '今天又是新的一天，昨天的遗憾就留在昨天。', defaultSign: '— 重新开始', enabled: true },
  { object: 'self', scene: 'cheer', text: '允许自己今天慢一点，但别忘了前进的方向。', defaultSign: '— 慢一点也没事', enabled: true },
  { object: 'self', scene: 'cheer', text: '你已经很努力了，结果交给时间。你只管继续走。', defaultSign: '— 交给时间', enabled: true },

  // 自己 - 反思（+3）
  { object: 'self', scene: 'reflect', text: '有多久没问过自己：现在的你，过得开心吗？', defaultSign: '— 问问自己', enabled: true },
  { object: 'self', scene: 'reflect', text: '你不是不够好，只是对自己太苛刻了。', defaultSign: '— 别太苛刻', enabled: true },
  { object: 'self', scene: 'reflect', text: '成长不是变成另一个人，而是慢慢接受本来的自己。', defaultSign: '— 接受自己', enabled: true }
]

exports.main = async (event, context) => {
  const collection = db.collection('messages')

  try {
    // 分批并发写入，每批 10 条
    const BATCH_SIZE = 10
    let successCount = 0
    let failCount = 0

    for (let i = 0; i < messages.length; i += BATCH_SIZE) {
      const batch = messages.slice(i, i + BATCH_SIZE)
      const results = await Promise.allSettled(
        batch.map(msg => collection.add({ data: msg }))
      )
      results.forEach(r => {
        if (r.status === 'fulfilled') successCount++
        else {
          console.error('添加失败:', r.reason)
          failCount++
        }
      })
    }

    return {
      code: 0,
      msg: '初始化完成',
      total: messages.length,
      success: successCount,
      fail: failCount
    }
  } catch (err) {
    console.error('initData error:', err)
    return { code: -1, msg: '初始化失败', error: err.message }
  }
}
