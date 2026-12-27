# Fluent 2 让常用命令容易发现和重复操作

适合桌面办公、文档协作、编辑表单和指令密集的工具。把高频动作放在工作对象附近，次要动作折叠到菜单。操作后明确显示结果，弹层关闭后将焦点还给来源。全局值映射到语义别名，已有 Fluent 项目优先读 Provider 主题。

## 官方可核对的尺度

- [布局](https://fluent2.microsoft.design/layout)列出从 320、480、640、1024、1366、1920 px 起的宽度等级。常见网格为 12 列。间距中有 2、4、6、8、12、16、24、32 px 等档位。
- [网页字阶](https://fluent2.microsoft.design/typography)中 Body 1 是 14/20 px，Caption 1 是 12/16 px，Title 3 是 24/32 px。使用系统可用字体并检查中文回退。
- [形状](https://fluent2.microsoft.design/shapes/)中小徽标、按钮和弹出层示例半径分别为 2、4、12 px。[React 按钮源码](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/library/src/components/Button/useButtonStyles.styles.ts)中等文字按钮按 20 px 行高、上下各 5 px 内边距和各 1 px 边框推得 32 px。实际按项目版本核对。
- [颜色](https://fluent2.microsoft.design/color)区分中性、品牌与状态用途。[阴影](https://fluent2.microsoft.design/elevation)用两层投影建立浮层关系。[命令反馈](https://fluent2.microsoft.design/components/web/react/core/button/usage)应明确成功或失败。

## 网页起点由本技能选择

[fluent.css](../assets/fluent.css) 用蓝色浅色主题。行高、各档列数、44 CSS px 触摸目标和浮层阴影是本技能的组合。验收 Tab 顺序、焦点、Esc、保存反馈和窄屏命令入口。
