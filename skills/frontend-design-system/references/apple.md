# Apple HIG 让内容优先并适应系统设置

适合阅读、个人作品和 Apple 平台的内容查看器。保持主内容连续，靠字号、留白和系统控件建立层级。内容放在安全区域内，宽屏可把临时导航改成侧栏，窄屏允许文字和相邻控件换行。若核心工作是高密度跨行比较，不因喜欢留白就选它。

## 官方可核对的尺度

- [布局与安全区域](https://developer.apple.com/design/human-interface-guidelines/layout)使用可用空间和尺寸类别。横竖屏、分屏与系统栏会改变可用空间，没有一组通用网页断点。
- [iOS 和 iPadOS 字体](https://developer.apple.com/design/human-interface-guidelines/typography)的默认 Large 档，正文字号和行距为 17/22 pt，大标题为 34/41 pt，脚注为 13/18 pt。动态字体放大后也应完整显示。
- [无障碍](https://developer.apple.com/design/human-interface-guidelines/accessibility)列出的 iOS 和 iPadOS 默认按钮为 44×44 pt，最小为 28×28 pt。默认值并非所有平台的硬下限。[颜色](https://developer.apple.com/design/human-interface-guidelines/color)随系统外观和对比度调整，原生端用系统语义色。

## 网页起点由本技能选择

[apple.css](../assets/apple.css) 用系统字体和可缩放字号，按网页可读性增大行高。触控目标从 44 CSS px 起，640 和 1024 CSS px 切换布局。圆角、蓝色、栅格和浮层阴影均为网页选择。不要把 pt 写进网页充当等值像素。全屏布局按需用 env(safe-area-inset-*)。验收长标题、文字放大、窄窗和安全区域。
