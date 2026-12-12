# 理想生活遗址 · RUINS OF AN IDEAL LIFE

**吕鑫妍**　/　上海 V2Fun 3D AI 黑客松　/　实时 3D 交互艺术　/　V1.6.5

[**进入房间 · PLAY ONLINE**](https://codfish-cloud551.github.io/Ruins-of-an-Ideal-Life/)　｜　[观看 2 分 05 秒参赛演示](https://www.bilibili.com/video/BV1qfyAzvED8/)

[![理想生活遗址](cover.png)](https://codfish-cloud551.github.io/Ruins-of-an-Ideal-Life/)

> 未来尚未发生，却已经拥有了体积。
>
> The future has yet to happen, yet it already occupies space.

一把吉他，和一个可以弹琴的夜晚，哪一个先到家？

一间都市公寓收藏着不同版本的未来。观众拨动“明日机器”，物件一点点占据房间。人只在墙上留下一道影子，伸手在空中写下 ∞。手停了下来，日期中的 8 却落进房间，横转、增殖。

## Online Play

[进入《理想生活遗址》](https://codfish-cloud551.github.io/Ruins-of-an-Ideal-Life/) 。首次加载需下载房间模型。建议使用电脑浏览器，开启硬件加速和声音。

进入公寓，试用一件物品。向左拨动日期，看看房间还剩下多少地方。按住一件物品，留意其他物品怎样变化。

## 在 Windows 上离线体验

1. 在 GitHub 仓库主页选择 **Code → Download ZIP** 并完整解压。请使用 Node.js 22.18+ 或 24，以及支持 WebGL 2 的 Chrome 或 Edge。
2. 双击 **Start-Chromatic.cmd**。启动器校验作品后打开本机网页。保持窗口开启，无需安装项目依赖。
3. 点 ENTER，选择一种生活，完成三次试用。向左拨日期或点前进键，长按物件观察此消彼长的空间。到 SOMEDAY 时留意后墙。
4. 在最后一幕按住双人床，等待结语。RE-ENTER 可重玩。退出时关闭网页，在服务窗口按 Ctrl+C。

若只想关闭物件拟音，可双击 Safe.cmd。浏览器不能直接通过双击 index.html 运行作品。

## 制作

V2Fun 生成公寓里的 11 件物品及现场随机物件橙红色数字 8。Three.js 在房间内呈现增长、折射和晶体增殖。墙上的人体轮廓来自实拍，V2Fun Turbo 动捕输出的 223 帧左腕坐标控制手边半影的位置与柔度。

This real-time interactive work turns an urban apartment into an archaeology of an unlived future. Download and extract the ZIP, then run **Start-Chromatic.cmd** on Windows with Node.js 22.18+ or 24. Choose a life to imagine, try an object three times, then advance the date. Watch the back wall at SOMEDAY.

本仓库提供封版运行文件。原工程版本为 bf13788。第三方组件许可见 [Three.js](THREE-LICENSE.txt) 和 [Liquid Glass](LIQUID-GLASS-LICENSE.txt)。
