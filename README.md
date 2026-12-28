# 观流 · 技能包（Guanliu skill pack for DeepSeek Harness）

> 把选择看见什么的权利拿回来。记录的是做法、踩过的坑，和这套东西怎么做出来的。

## 这是什么

一套可检查的观流方法技能包：把推荐流、搜索、主页三种可见性放在同一张桌子上比较，看见平台分发权如何排序。只读、只挑、不刷量；不做自动点赞/评论，不制造数据。

矩阵判据、评论区账号分类和 2026-12-24 的脱敏案例，都是这套观察方法的一部分。它们回答「作用到具体用户这一端看到了什么」，不是平台全量；「未发现异常」只表示没有命中判据，不等于证明是真人。

附 2026-12-24 一次节日热点事件的完整案例（983 个账号、953 条评论；已脱敏，只给聚合数字）。

另外记了**这套东西是怎么被做出来的**：`09_制作观流.md`（五次换阵地、数据模式、设置项从哪来、出过的问题、如果重来）。

## 装

这是一个 **DSH 的 skill 插件**（`dsh-guanliu-skill`），装上有一个技能 `guanliu-matrix-watch`。

- 在 DSH 的插件市场（dsh-market）里搜 `guanliu`（收录 PR：awesome-dsh-plugin#26926，合并后可见），或
- `dsh plugin add github:WujingQiandui/dsh-guanliu-skill`（仓库已公开，npm 未发布；安装需要本机有 git）。

装上后，技能 `guanliu-matrix-watch` 出现在技能的 Skills 列表里。

## 内容

```
skills/guanliu-matrix-watch/
  SKILL.md                               主技能：什么时候用、步骤、红线
  references/
    01_采集与平台限制.md
    02_六条矩阵判据.md
    03_锚点规则与无作品组.md
    04_评论区账号分类与比例.md
    05_案例_2026-12-24.md
    06_实验方法_时长与事件.md
    07_教本地模型干活.md
    08_记忆卡设计.md
    09_制作观流.md
    10_功能与设置全集.md
    11_自己的网站.md
    12_滑动与自动.md
    13_链接_下载_语音.md
    14_三个实验.md
lib/index.js                             Cordis 插件入口（把 skills 注册给 DSH）
cordis.patch.yml                         DSH bundle manifest
package.json
```

## 不开源什么

- 观流本体（本地服务、前端、调度、模型流程约 1.8 万行）的代码；
- 采集数据、账号、API key、cookie、以及任何会指向真人的信息。

## 许可

- 文字（SKILL.md 与 references）：CC BY 4.0
- 代码（lib/index.js）：MIT

## 注意

- 这套方法只回答「作用到具体用户这一端看到了什么」，不是平台全量。
- 平台接口与限制随时变化；文中数字是 2026-11—12 的实测。
- 「矩阵 / 带任务」是按规则判出的类别，不是对背后是谁的定论。
