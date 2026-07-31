# 项目长期笔记 —「把这句话说给TA」小程序

## 产品本质
替人表达郑重情感的"心意载体"（对爸妈/伴侣/朋友/自己说话，生成卡片分享）。界面的郑重程度 = 心意的郑重程度，视觉质感是产品功能的一部分，不是装饰。

## 用户审美偏好（2026-07-31 确认）
- 追求"质感/高级感"：一眼可辨的品质信号，静态视觉本身就要精致
- 判断标准（衣服类比）：面料=色彩有厚度、剪裁=留白有节奏、做工=字体有精调、合身=认得用户的专属感、版型=专属母题
- 专属母题方向：书信（信纸暖白、手写感、火漆印、邮戳）
- 不喜欢：均匀无层次的"均码感"列表、廉价贴纸感、千篇一律的白卡+灰阴影

## 设计系统（2026-07-31 定稿：书信质感，全 5 页统一）
- 全局 tokens 在 app.wxss：--paper 暖纸/--letter 信笺白/--ink 墨色/--vermilion 朱砂/--line-warm/--serif-cn 宋体栈
- 共享组件类在 app.wxss：.paper-card/.stamp 邮票框/.seal-dot 小方印/.postmark 邮戳/.wax-seal 火漆印/.letter-lines 信笺横线/.letter-text/.letter-sign
- 按钮：.btn-primary=朱砂渐变、.btn-secondary=信笺白+暖描边；全局导航/背景 #f6f1e7
- 信笺横线规则：行高必须等于线距（默认 56rpx；大字号页面覆盖 .letter-lines 线距）
- 例外：preview 页聊天气泡保留微信绿 #07c160（模拟真实微信，有意为之）

## 代码约定
- emoji 统一从 app.js globalData.objects 读取（#12）
- 跨页传消息用 globalData._currentMsg / _previewMsg，避免 URL 超长（#11）
- 通用样式与书信组件在 app.wxss，页面 wxss 只写布局，不重复定义
