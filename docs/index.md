<script setup>
import { useData } from 'vitepress'
import { ref, onMounted } from 'vue'
const { theme } = useData()
const sitePv = ref('...')
const siteUv = ref('...')
onMounted(async () => {
  try {
    const r = await fetch('/api/counter')
    const d = await r.json()
    sitePv.value = d.pv
    siteUv.value = d.uv
  } catch {}
})
</script>

# 科学上网完全指南

> 一份写给零基础小白的开放教程：教你用开源客户端搭配机场，5 分钟跑通第一次，常见问题逐个排查。

<div style="display:inline-block; padding:4px 14px; margin:8px 0; background:var(--vp-c-brand-soft); border-radius:20px; font-size:0.9em;">
  🕒 内容最后更新：<strong>{{ theme.siteLastUpdated }}</strong>（持续更新中）
</div>

<div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin:12px 0 4px; font-size:0.9em;">
  <span style="display:inline-flex; align-items:center; gap:6px; padding:4px 12px; background:var(--vp-c-default-soft); border-radius:16px;">
    👁️ <span>累计浏览 <span title="全站总浏览量">{{ sitePv }}</span> 次</span>
  </span>
  <span style="display:inline-flex; align-items:center; gap:6px; padding:4px 12px; background:var(--vp-c-default-soft); border-radius:16px;">
    🧭 <span>累计访客 <span title="全站独立访客">{{ siteUv }}</span> 人</span>
  </span>
  <a href="./08-faq.html#comments" style="display:inline-flex; align-items:center; gap:6px; padding:4px 12px; background:var(--vp-c-default-soft); border-radius:16px; text-decoration:none; color:var(--vp-c-text-1);">
    💬 <span>去评论区留言</span>
  </a>
</div>


**这是一份开放文档**，任何人都可以阅读、转发、反馈。如果你照着做遇到了问题，或者发现哪里过时了，欢迎在 [GitHub 仓库](https://github.com/Joshmax010/science-online-guide) 留言，我们会持续更新。

---

## ✨ 本文亮点

- 🎓 **零基础友好** — 不预设任何背景知识，从「为什么需要」讲到「怎么配置」再到「出问题了怎么办」
- 💻 **全平台覆盖** — Windows、macOS、安卓、iPhone，一个文档搞定所有设备
- 🔗 **实测推荐** — 推荐服务商实测报告公开，邀请链接透明标注
- 🖼️ **图文并茂** — 每个操作步骤都配有截图，照着点就能跑通
- 🔄 **持续更新** — 内容随机场和客户端变化持续更新

---

## 📖 目录

| 章⁠节&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | 内⁠容&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; |
|------|------|
| [01 为什么需要科学上网](01-why.md) | 使用场景、能带来什么、需要知道的风险 |
| [02 基础概念](02-concepts.md) | 墙、代理、加密、节点、机场、订阅……一次搞懂 |
| [03 客户端选择](03-clients.md) | Clash 系 / v2ray 系对比，各平台怎么选 |
| [04 机场推荐](04-airports.md) | 怎么判断机场靠不靠谱 + 实测推荐清单 |
| [05 电脑端操作（Windows / macOS）](05-windows.md) | 从下载到连接，六步跑通 |
| [06 手机配置](06-mobile.md) | 安卓（v2rayNG）+ iPhone（Shadowrocket）全流程 |
| [07 聚合 App 与机场的差异](07-comparison.md) | 省事 vs 省钱，该怎么选 |
| [08 常见问题](08-faq.md) | 连不上、速度慢、下载失败……逐个排查 |
| [09 安全与免责](09-safety.md) | 必读：安全使用建议与免责声明 |
| [机场测评](review-yuetu-tsuki.md) | 推荐服务商的实测报告，含晚高峰速度与解锁检测 |

---

## 🚀 快速开始

已经等不及了？三步直接上手：

1. 去 [04 机场推荐](04-airports.md) 选一个机场，购买并拿到订阅链接
2. 按 [05 电脑端操作](05-windows.md) 或 [06 手机配置](06-mobile.md) 装好客户端
3. 遇到问题先查 [08 常见问题](08-faq.md)

> ⚠️ **法律与风险提示**：不同地区对网络访问工具的规定不同。使用前请了解并遵守你所在地区的法律法规。详见 [安全与免责](09-safety.md)。

---

## 💬 反馈与贡献

发现错误、步骤过时、或想贡献内容？欢迎前往 [GitHub 仓库](https://github.com/Joshmax010/science-online-guide) 提 [Issue](https://github.com/Joshmax010/science-online-guide/issues) 或 [PR](https://github.com/Joshmax010/science-online-guide/pulls)。

| 渠⁠道&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | 链⁠接&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; |
|------|------|
| 🐛 提交问题 / 反馈错误 | [GitHub Issues](https://github.com/Joshmax010/science-online-guide/issues) |
| 📖 在线阅读源文件 | [docs/ 目录](https://github.com/Joshmax010/science-online-guide/tree/main/docs) |
| 🔧 贡献代码 / 内容修改 | [Pull Requests](https://github.com/Joshmax010/science-online-guide/pulls) |

反馈时请提供：**设备型号、系统版本、客户端名称与版本、具体操作步骤、报错信息或截图**，以便快速定位问题。

---

## 🙏 支持

感谢阅读。希望这份文档能帮你顺利、安全地获取你需要的网络资源。

如果有帮助到您，可以给 [GitHub 仓库](https://github.com/Joshmax010/science-online-guide) 点个 ⭐ Star 支持一下，创作不易，谢谢！

有需要 iOS Shadowrocket（小火箭）、自己不知道怎么下载的，也可以联系作者获取。

---
