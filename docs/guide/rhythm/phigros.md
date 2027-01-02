# Phigros（屁股肉）

成绩、曲目资料、猜歌小游戏和签到任务。

绑完发 `#phi pgr`，回的是一张 B30 成绩图。

::: tip 指令前缀
Phigros 指令用 `#phi` 或 `/phi` 开头：查 b30 要发 `#phi pgr` 或 `/phi pgr`，只发 `#pgr`、`/pgr` 没反应。
:::

::: warning 先绑定才能用
大部分功能要绑定后才能用。没绑定之前只能查曲目、谱面和定数这类公开资料，查不到你自己的成绩。
:::

## 两步把号绑上来

**方法一：TapTap 扫码（推荐）**

发 `#phi bind qrcode`，会回一个二维码，用手机扫码授权，跟着提示走完就行。

**方法二：手动填 sessionToken**

先发 `#phi tk help`，里面写了怎么拿到 sessionToken。拿到之后发 `#phi bind <你的 sessionToken>`。

sessionToken 等同于账号凭证，建议私聊发，别贴到群里。

<p class="disclaimer"><strong>免责声明</strong>　扫码或手动填 sessionToken 都是为了拿到查分要用的凭证，Bot 只保存这份凭证和查到的成绩，不用它做别的事。我方仅提供 Phigros 成绩查询相关服务，万一遇到封号、被盗这类情况与我们无关。害怕风险请勿绑定~</p>

下文统一用 `#phi` 开头，实际能触发的写法以 `#phi 帮助` 菜单为准。

## 平时最常用这几条

- 看自己的 B30 → `#phi pgr`
- B30 想带曲绘当背景 → `#phi pgr df`
- 看 P30 → `#phi p30`
- 个人 RKS 和账号信息 → `#phi info`
- 一首歌打了多少 → `#phi score <曲名>`
- 查谱面定数和物量 → `#phi chart <曲名> <难度>`
- 刚打完，想刷新 → `#phi update`
- 猜歌玩一局 → `#phi guess`

<figure class="doc-shot">
  <a href="/shots/phi-b30.jpg" target="_blank" rel="noopener"><img src="/shots/phi-b30.jpg" alt="#phi pgr 返回的 B30 成绩图" loading="lazy"></a>
  <figcaption>发一次 <code>#phi pgr</code> 回来的样子，B30、单曲成绩和 RKS 都在同一张图里。</figcaption>
</figure>

## 常见问题

### 扫码之后没反应

二维码有时效，等太久就重新发 `#phi bind qrcode`。扫完记得回到 QQ 看它回没回话，有时候是群消息刷太快被顶掉了。

### sessionToken 从哪找

发 `#phi tk help`，那份说明里写得很细。拿到之后私聊发 `#phi bind <token>`，别发在群里。

### 绑定成功了，但一条成绩都没有

Bot 拿到的是你的云存档。游戏里没开云存档，或者存档一直没往上传，就没有数据可查。先去游戏里同步一次云存档，回来发 `#phi update`。

### 成绩停在几天前

`#phi pgr` 本身会顺手更新，但刚打完想立刻看到，发一次 `#phi update` 强制刷。

### RKS 和游戏里显示的差一点

Bot 是拿它存到的成绩自己算的。刚打完还没更新、或者有成绩没上传的时候，会差零点几，刷新完就对上了。

### 猜歌发了没反应

得先开局。发 `#phi guess` 开一局，之后直接发曲名才算是回答。

### 签到拿的 Notes 能干什么

换成绩图主题（`#phi market`）、重置任务（`#phi retask`，每天第一次免费）、转给别人（`#phi send @对方 数量`）。

### 想换号或者解绑

发 `#phi unbind`，会有二次确认。它只清 Bot 这边存的 token、存档和历史，不会动你 TapTap 账号本身。

### 图片半天不出来

出图吃性能，群里几个人同时查会排队，等一下再发一次。

## 其余指令

::: details 查成绩与统计

| 指令 | 说明 |
| --- | --- |
| `#phi 杠批比三零` | B30 的中文写法，效果同 `pgr` |
| `#phi b50` `#phi b60` | 指定数量的成绩图，把数字换掉就行 |
| `#phi x30` | 只看 1 good 的成绩 |
| `#phi fc30` | 只看全连的成绩 |
| `#phi lvsco 14 IN HD` | 指定定数范围的成绩统计图，可写 `15+`、`12-15` |
| `#phi chap c0` | 章节成绩，`#phi chap help` 查支持的章节 |
| `#phi ahv 15` | 定数成绩表，可加 `-v 3.5.1` 指定版本 |
| `#phi 理论分表` | 模拟的理论 RKS，不依赖存档，可加 `-v` 指定版本 |
| `#phi list -dif 11.1-12.2 -acc 98.5-100 IN FC` | 按条件筛成绩 |
| `#phi hisb30` | 按历史记录算 B30 变化 |
| `#phi lmtacc 98.5` | 筛掉低于该 ACC 的成绩重算 RKS |
| `#phi 越30` | 用低于越级线的成绩构造 B30，可加 `flick` 计入划键 |
| `#phi best 19` | 文字版成绩单，完整版建议私聊 |
| `#phi suggest 15 F` | 推分建议，目标是让数值 +0.01 |
| `#phi data` | 查 data 数量 |
:::

::: details 曲目与图鉴

| 指令 | 说明 |
| --- | --- |
| `#phi song 996` | 曲目图鉴，加 `-p 2` 翻评论页 |
| `#phi chart <曲名> <难度>` | 谱面详情 |
| `#phi table 15` | 定数表，可加 `-v` 指定版本 |
| `#phi ill <曲目>` | 曲目曲绘 |
| `#phi alias <ID 或别名>` | 查歌曲别名 |
| `#phi search bpm 1-300` | 按 BPM、定数、物量条件搜曲 |
| `#phi rand 13+` | 随机谱面，可写 `15-`、`14-16 AT` |
| `#phi randclg 40+ IN` | 随机课题 |
| `#phi com 15.9 99.50` | 算等效 RKS |
| `#phi tag df IN` | 看谱面标签 |
| `#phi settag df IN 底力` | 给谱面打标签 |
| `#phi cmt 996 HD` | 评论曲目，换行后写内容 |
| `#phi mycmt` | 看自己发过的评论 |
| `#phi recmt <评论ID>` | 查看并确认删评 |
| `#phi tips` | 随机 tips |
:::

::: details 排行

| 指令 | 说明 |
| --- | --- |
| `#phi ranklist` | 放榜 |
| `#phi rankfind 16.1` | 查某个 RKS 的排名 |
:::

::: details 别名提案

这个板块还在测试，提交的提案短期内不会审核。

| 指令 | 说明 |
| --- | --- |
| `#phi alias submit <曲目>` | 提交别名提案，后面按提示写别名和理由，仅限私聊，需要已绑定 |
| `#phi alias mine` | 查自己提交的提案和审核状态 |
| `#phi alias public` | 查正在公开投票的提案 |
| `#phi alias appeal <提案ID>` | 为被拒的提案申请公开评审，理由 10 到 500 字 |
| `#phi alias vote <提案ID> yes` | 参与投票，也可写 `no` |
| `#phi alias unvote <提案ID>` | 撤回自己的投票 |
:::

::: details 娱乐

| 指令 | 说明 |
| --- | --- |
| `#phi ltr` | 开字母小游戏，回答用 `#phi 开 A` |
| `#phi guess` | 猜曲绘，回答直接发曲名 |
| `#phi tipgame` | 提示猜歌 |
| `#phi 弗一把 IN 14+` | 猜歌，每次猜测会对比曲目属性逐步逼近 |
| `#phi jrrp` | 今日人品，纯娱乐 |
| `#phi sign` | 签到拿 Notes 和任务卡片 |
| `#phi task` | 看自己的任务 |
| `#phi retask` | 花 20 Notes 重置任务，每天第一次免费 |
| `#phi send @某人 520` | Notes 转账，会扣一点手续费 |
:::

::: details 个性化

| 指令 | 说明 |
| --- | --- |
| `#phi market` | 浏览主题市场，换成绩图主题 |
| `#phi market <主题ID>` | 直接使用指定主题 |
| `#phi myset theme 1` | 查看和修改设置 |
:::

<p class="page-updated">本页最近更新于 2026 年 12 月 29 日</p>
