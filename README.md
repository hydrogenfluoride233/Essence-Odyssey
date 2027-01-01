# Essence Odyssey · 本源远征

<div align="right">

**中文** · [English](README_EN.md)

</div>

[![版本](https://img.shields.io/badge/版本-0.2.6-blue.svg)](https://www.curseforge.com/minecraft/modpacks/essence-odyssey)
[![Minecraft](https://img.shields.io/badge/Minecraft-1.21.1-62B47A.svg)](https://www.curseforge.com/minecraft/modpacks/essence-odyssey)
[![NeoForge](https://img.shields.io/badge/NeoForge-21.1-EA6E1E.svg)](https://www.curseforge.com/minecraft/modpacks/essence-odyssey)
[![下载](https://img.shields.io/badge/CurseForge-下载-F16436.svg?logo=curseforge&logoColor=white)](https://www.curseforge.com/minecraft/modpacks/essence-odyssey)
[![许可](https://img.shields.io/badge/许可-CC_BY--NC--SA_4.0-lightgrey.svg)](LICENSE)

这是一个以科技、魔法和冒险为主线的整合包。在这场跨越世界的远征中，你将探索六个维度，解析六种元始要素，建立跨模组产线，逐步迈向终局：寻找世界的本源。

CurseForge 项目页：<https://www.curseforge.com/minecraft/modpacks/essence-odyssey>

![main](.github/pictures/main.png)

## 故事线

你是方块世界里的一个普通人。某天你捡到一本笔记，笔记里的世界和你熟悉的不太一样：紫水晶会对某些东西起反应，世界好像在回应什么。你不知道为什么，但你想知道为什么。于是你跟着笔记走了下去。

你走过六个维度，收集了六种元始要素。你发现了一颗陨石，里面藏着一段不属于任何已知文明的记录。你破译了它，第一次看清这个世界是怎么运转的。

后来，你用科技与魔法把要素转化成其他形态，量产要素，又把元始要素组合为二级要素。你一步步接近那个最初无法理解的问题：世界为什么在回应你。

没有人告诉你该往哪走。你只有一本笔记，和一条你自己走出来的路。

## 玩法

### 六个维度，六种元始要素

| 维度 | 主世界 | 下界 | 暮色森林 | 天境 | 末地 | 永恒星光 |
|---|---|---|---|---|---|---|
| 要素 | 水 | 火 | 地 | 风 | 混沌 | 秩序 |

每个维度有自己获取要素的方式：用紫水晶碎片与维度互动，得到对应的要素结晶。

### 要素的形态

要素从固态的结晶开始，往后是液态的流体、气态的精粹，中间穿插自然灵气（Nature's Aura）的印记、新生魔艺（Ars Nouveau）的精华、命血术（Neo Vitae）的铭文工具，以及植物魔法（Botania）的符文等衍生物。每种形态有自己的获取方式和用途，随进度一层层开放。

### 二级要素

六种元始要素两两组合，共得到 15 种二级要素。二级要素有多种生产路线，你可以根据自己的科技线选择生产方式（尚未完成）。

### 科技、魔法与冒险

三条线并行，彼此交织。AE2 从游戏早期就接入进度，不是到后期才解锁。

## 安装

1. 在 [CurseForge 项目页](https://www.curseforge.com/minecraft/modpacks/essence-odyssey) 安装稳定版（Minecraft 1.21.1 ＋ NeoForge 21.1）。
2. 给游戏分配 6–8 GB 内存。

## 开发状态与反馈

整合包处于早期开发阶段，主线任务和终局内容尚未完成，章节内容仍在逐章补充。你可能会遇到占位内容或“刻意的游戏设计”。

开发期间提供完整的中文内容和基本的英文内容（英文从 0.2.2 起提供，之后的版本持续补充）。主要内容与系统基本完成后，再完善英文翻译与本地化。

遇到问题可以在 [Issues](https://github.com/hydrogenfluoride233/Essence-Odyssey/issues)、CurseForge 项目页或官方 QQ 群（1077071243）反馈。

## 开发版与参与开发

这个仓库是整合包的开发实例，开发中的内容直接提交到这里。开发版是未发布的内容，可能有 bug，也不保证存档兼容。

| 文档 | 内容 |
|---|---|
| [同步说明](.github/同步说明.md) | 跑最新的开发版：clone 仓库，用 `sync-and-play.bat`（macOS 与 Linux 用 `sync-and-play.command`）把模组和配置装进实例 |
| [参与开发](.github/CONTRIBUTING.md) | 收哪些改动、提交信息与 PR 说明怎么写、哪些文件不手改 |
| [项目结构](.github/项目结构.md) | 各目录放什么、KubeJS 脚本怎么组织与加载、packwiz 清单、哪些文件是生成的 |
| [第三方内容与致谢](THIRD-PARTY.md) | 汉化、贴图等第三方内容的来源与许可 |

### AI 辅助开发

作者使用 DeepSeek Harness（DSH）、Claude 和 Codex 辅助编写代码、查阅技术资料、整理和审阅文档。玩法设计与最终审核由作者负责。

[![powered by dsh](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
[![powered by Claude](https://img.shields.io/badge/powered_by-Claude-D97757?style=flat-square&logo=claude&logoColor=white)](https://github.com/anthropics/claude-code)
[![powered by Codex](https://img.shields.io/badge/powered_by-Codex-10A37F?style=flat-square)](https://github.com/openai/codex)

## Essence Odyssey Suite

《本源远征》自研的两个模组随整合包一起安装。NeoForge 的模组列表里有两项，它们共用一个 JAR，无需单独下载。

| 模组 | Mod ID | 功能 |
|---|---|---|
| Essence Odyssey Core | `eocore` | 管理资源和视觉效果，提供祭坛光点、JEI「世界交互」页等跨模组功能 |
| Essence Odyssey Materials | `eomaterials` | 注册板、线、杆、齿轮和粉，提供统一风格的贴图。整合包通过 Almost Unified 优先选用这些物品 |

本仓库提供编译好的 JAR。两个模组的源码和美术源文件由作者私下维护。

## 贡献者（排名不分先后）

| 角色 | 贡献 | 联系方式 |
|---|---|---|
| **hydrogenfluoride/钴蓝** | 作者：内容取舍、数值平衡、KubeJS 脚本、设定与文案 |[GitHub](https://github.com/hydrogenfluoride233)|
| **sweetcornna** | 贡献者：代码与设计建议、部分美术资产 |[GitHub](https://github.com/sweetcornna)|
| **剑歇** | 贡献者：提供创意与设计建议，文本整合 |[Bilibili](https://space.bilibili.com/433356862)|
| **丘山** | 贡献者（？）：核心模组的第一个 issue |[GitHub](https://github.com/PWJCSqiushan)|
| **萧云** | 美术：标题画面插画 |[Bilibili](https://space.bilibili.com/332020920)|
| **外婆家地头的卷心菜** | 测试：测试游戏中实际表现，提供游玩反馈 |[Bilibili](https://space.bilibili.com/1916920800)|
| **XiaoY** | 测试：反馈了100个滚木 |[Bilibili](https://space.bilibili.com/631876173)|
| **小岛** | 测试：hf老师做的太好导致测试了滚木 |[Bilibili](https://space.bilibili.com/1411422673)|
| **铁陵-irontomb** | 测试：提供游玩反馈 |[Bilibili](https://space.bilibili.com/1679358153)|
| **氯化钠** | 吉祥物：（说了一些关于本源远征的话） |[Bilibili](https://space.bilibili.com/508963951)|
| **陌屿君** | 吉祥物：真的不在摸鱼！ |[Bilibili](https://space.bilibili.com/499977642)|
| **其琛琛琛** | 吉祥物：给予蓝狼言语上的支持与鼓励 |[Bilibili](https://space.bilibili.com/541846318)|

## 授权｜License

| 范围 | 许可 |
|---|---|
| 整合包本体，以及 `config/`、`defaultconfigs/`、`kubejs/` 下的配置、数据、资源与汉化 | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)（署名—非商业性使用—相同方式共享） |
| `kubejs/` 目录下作者原创的 `.js` 脚本 | [MIT](kubejs/LICENSE) |
| 自研模组集合 `Essence Odyssey Suite`（含 `eocore` 和 `eomaterials`） | All Rights Reserved；允许未修改的二进制随本整合包分发，正式版亦发布在 CurseForge；不用于其它整合包、不提供公共 API |
| 第三方内容（各模组、社区汉化、他人素材） | 各自原始许可，见 [THIRD-PARTY.md](THIRD-PARTY.md) |

上表的 CC BY-NC-SA 4.0 不覆盖 `mods/` 下的两个裸 jar（`Aether's Delight` 与 `Essence Odyssey Suite`），它们按各自项目与上表的条款分发。

标题画面插画由萧云绘制，版权归作者；它随 `Essence Odyssey Suite` 分发，绘者保留作品用于个人宣传的权利。

转载或改编请注明「Essence Odyssey / 本源远征 by hydrogenfluoride」、附协议链接并标明是否改动；禁止商业使用；改编作品需以相同协议发布。协议全文见 [LICENSE](LICENSE)。
