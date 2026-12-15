# Minecraft

群里说的话能进游戏，游戏里的聊天也能回到群里。两个方向都通，叫群服互联。

这个功能按群开。想开的话，到[「喵子的后援团」](https://qun.qq.com/universal-share/share?ac=1&authKey=bR0RLPfivX3uzZHEsNTn2E2NG%2BIENrJ4GcFjzOdh9LPPFKk7lFOkmrx4IxktZJ6H&busi_data=eyJncm91cENvZGUiOiIxMTA4NDE5Nzk4IiwidG9rZW4iOiJXS1dTVko2Q3hlL2VZbFk2ZWpEUWsvS1p3OEM1KzlnU0UyTHFvVUh2L00vUEZEUlBodDlxY1doQjFHc3BTYVVzIiwidWluIjoiMzM3Nzg1ODA1OSJ9&data=_Eg9uXObWkCyU_52PXH-3hBk0rAtoqUVKBALco0kuFpXuv47K7TG2r8WAZXOP4HIkMQlgqXsm6WQknxzC5b1Xg&svctype=4&tempid=h5_group_info)（群号 1108419798）找群主喵桃。开之前先把服务器这边对一遍，缺一条都接不上。

## 服务器得满足这几条

**一、装得上鹊桥**

Java 版的服务器就行，模组服、插件服都可以，velocity 群组服也算。前提是装得上鹊桥的插件或者模组，群和游戏靠它对接。

不确定自己那台能不能装，去 [Modrinth 的鹊桥页面](https://modrinth.com/plugin/queqiao)按服务端版本和加载器筛一遍。筛不出对应版本，就是装不了。

**二、有独立公网 IP，能放行端口**

服务器所在的机器要有一个能被外部直接访问的独立公网 IP，只认 IPv4。这个 IP 上还得能在防火墙放行一个端口，专门给机器人和服务器通信用。

**三、面板服要多开一个端口**

面板服一般只给一个端口，上面那个端口占掉之后就没有了，所以还得再开一个没被占用的。第二个端口通常要单独买。

**四、实在不行就用组网**

第二条满足不了，只能装虚拟局域网软件，把机器人和服务器拉进同一个网里，走内网地址连。效果一样，配置麻烦一点。

## 开通之后

群里正常说话就进游戏了，前面带 QQ 昵称；游戏里打的字会回到群里，带玩家名。

- `#mc私聊 Steve 你好` 只对某一个玩家说
- `#mc动作栏 欢迎新玩家` 顶到准星上方那一行
- `#mc标题` / `#mc副标题` 居中大字
- `#mc广播` 服务器广播
- `#mc命令` 走 RCON 执行，能执行什么看给它的权限

后面想指定发到哪台服，加个服务器名，比如 `#mc广播 开服了 Server1`。这种指定服务器的用法只有喵桃能做，群友不写服务器名，就发到本群正在同步的那台。

`#mc帮助` 是完整菜单。

## 注意

同步开着的时候，群里说什么游戏里都看得到，游戏里的聊天也会进群。别在群里聊不适合让游戏里的人知道的事，反过来也一样。

<p class="page-updated">本页最近更新于 2026 年 12 月 13 日</p>
