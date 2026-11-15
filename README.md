# 李白轨迹 · 微信小程序（uni-app x）

以「时空地图」为主舞台的李白生平产品：把 701—762 年的行走路线、50 位交往人物、74 行诗目、17 条历史事件挂在同一套**有口径**的数据上。

- 载体：**uni-app x**（`.uvue` + UTS）编译到微信小程序 `mp-weixin`
- 工具链：HBuilderX **5.34**（编译器版本 5.34，VDOM 模式，样式隔离 2.0，vapor）
- 无任何网络请求：数据全部是本地 TS 模块；唯一的持久化是一个本地存储 key

> 需求与验收的权威文档在 **[docs/PRD-李白轨迹小程序.md](docs/PRD-李白轨迹小程序.md)**（v4.0 现状实测版）。
> 本文只讲「怎么打开、代码在哪、怎么自证」。规划与决策过程在 [docs/优化分析与规划.md](docs/优化分析与规划.md)。

---

## 一分钟跑起来

1. HBuilderX 打开本目录（项目根即仓库根）。**不要在项目根放 `vite.config.js`**——uni-app x 会报 `resolve import vue` 直接编译失败。
2. 运行 → 运行到小程序模拟器 → 微信开发者工具。appid 在 `manifest.json` 的 `mp-weixin.appid`，换成你自己的即可。
3. 命令行验证编译：

```bash
"<HBuilderX>/cli.exe" launch mp-weixin --project "<本仓库绝对路径>" --compile true
# 期望：当前工程 7 个页面 … 编译成功 … ready in 约 20s
```

HBuilderX 监听 `.uvue`，约 3s 自动重编到 `unpackage/dist/dev/mp-weixin/`。**那个目录是产物，不要手改**，本仓库也没有把它入库。

## 自检：所有数字都能重跑

```bash
node tools/check_data.mjs      # 数据门禁：14 节口径清点 → 期望「硬错 0 条」，报告写入 docs/数据自检报告.txt
node tools/_probe_poems.mjs    # 反向注入 18 例 → 期望每例都让门禁 exit 1（证明门禁真的会咬人）
node tools/_probe_saved.mjs    # 反向注入 7 例，同上
```

门禁的规矩：**判据只认机械事实，且必须打印自己的口径**。硬错拦提交（exit 1），提示不拦。本仓库最后一次全量实测：`硬错 0 条 / 提示 50 条 / exit 0`。

---

## 代码在哪

```
App.uvue  main.ts  pages.json  manifest.json  uni.scss  index.html
pages/index/index.uvue      首页 = 舆图（Canvas 2D，产品主舞台）
friends/pages/*.uvue        分包 6 页：朋友圈 / 人物卡 / 关系详情 / 收藏 / 诗词馆 / 诗词详情
friends/static/avatars|cards  51 张头像 + 6 张典藏画（分包，微信主包因此只 ~1.55 MB）
common/libai_*.ts           口径与派生层（见下表）
common/tang_atlas_data.ts   舆图地理底数据（332 KB）
tools/check_data.mjs        数据门禁
tools/_probe_*.mjs          反向注入探针
docs/                       PRD、规划与交付记录、数据自检报告、相册对照表
```

`pages.json` 实测 **7 页**：主包 `pages/index/index` + `friends` 分包 6 页。
**没有底部 tabBar**（实测 `tabBar` 0 项）——导航条在分包内自建，主包不自建 5 tab。

### 口径层（这个产品的真正骨架）

| 模块 | 管什么 |
|---|---|
| `libai_schema.ts` | 全部词汇表与阈值：考证 6 档、时间精度 5 档（年份唯一出口 `yearText()`）、地点精度 4 档、内容状态 4 档、关系类型、线型、兜底文案、卡牌规范 `CARD_SPEC` |
| `libai_annotations.ts` | 实体级考证注记。**旁路叠加**，不改生成文件，所以重新抽取冲不掉 |
| `libai_evidence.ts` | 史料的源 + **字段级**主张表（结论取最弱一档） |
| `libai_events.ts` | 历史事件表 |
| `libai_poems.ts` | 诗目总表（74 行）与分层：全文 10 / 摘句 27 / 存目 37 |
| `libai_relations.ts` | 关系页与派生（不许 import `libai_poems`，依赖方向由门禁守住） |
| `libai_net_geom.ts` | 关系网的拖动 / 命中 / 连线归属纯函数——页面和门禁跑同一份函数，所以「按哪根线打开哪个人」能在手机外测 |
| `libai_saved.ts` | 本地收藏。一个 key（`libai.saved.v1`）、一对读写函数、只存引用，标题与年份现取现算 |
| `libai_nav_target.ts` | 页面间跳转走 ref 通道，不拼 URL 参数 |
| `libai_friends_data.ts` | **生成文件，禁止手改**（从上游网页版数据模块机械抽取） |

内容表述的硬规矩（PRD §5）：年份不许写裸「742 年」，必须走 `yearText()` 出「约 / 区间 / 年间」；证据链有一条「未考订」就不许写成肯定句；引文一律留空并注「原文待核」，不凭记忆写。

## 关于「克隆网页版」

本产品是把一个网页版历史地图的功能**移植进这个 uni-app 项目**，不是把网页版搬过来替代它。地理底数据与地图机制参考上游：

- Jiangshan Map（江山时序）：https://github.com/DeanChensj/jiangshan-map · https://deanchen.me/jiangshan-map/

本项目只入库自己维护的代码与派生数据；上游数据模块的副本（`temp_github/`）与一次性抽取中间产物不入库。

## 内容状态声明

- 事件与史料**全部处于「考订中」**：可作肯定陈述的字段当前为 0 条。这是数据阶段的真实状态，不是页面 bug。
- 人物形象为**艺术化设定，非历史写真**；无传世画像的人显式标注「无资料」。
- 存目层 37 行只有诗题没有本文；66 行系年待考（排序沉底，不伪装成年份）。缺口清单见 PRD §9（G-1…G-11）。

## 未入库清单与理由

`unpackage/`（编译产物 6.2 MB）· `versions/`（手工回滚快照 4.9 MB）· `temp_github/` + `temp_converted_regions.json`（上游数据副本与中间产物）· `*.bak*`（5 个编辑器备份）· `tools/_poem_dump.json`（探针转储）· `project.private.config.json`（开发者工具本地设置）· `patch_compiled_js.js` / `sync_js_file.js` / `update_regions_exact.js`（三条一次性脚本：它们改写编译产物、搬运 `temp_*` 中间件，与本文末的产物纪律相反，且全项目零引用——留在本地作历史，不公开）。

保留在库里的 `calc_locations.js` 与 `convert_exact_projection.js` 不属于这一类：它们不改动任何文件，只复现 Mercator 投影常数的推导，是 `common/tang_atlas_data.ts` 坐标口径的来历证据（PRD §3）。

需要这些历史留档的话，它们在原项目的对应目录里，本仓库刻意不带。

## 相册原画在哪

48 张出图母本（161.92 MB PNG）不在这份清单里，它们进的是 **Release**：`album-source-20261115`，单个 zip 资产。放 Release 而不是提交进仓库的理由是体积一旦入史就撤不掉；zip 而不是逐张资产的理由是 GitHub 的资产接口会洗掉非 ASCII 文件名。逐张与人物档案的对应、覆盖缺口与不规整清单见 [docs/相册对照表.md](docs/相册对照表.md)。
