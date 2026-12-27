# Material 3 按空间和操作方式重排

适合频繁触控、需要跨尺寸完成同一流程的产品。紧凑窗口用单栏，宽窗口可以并排列表与详情。保留选中项和返回路径。用角色颜色、形状与色调层级标识重点，避免每块内容都投影。

## 官方可核对的尺度

- [M3 自适应布局](https://m3.material.io/foundations/layout/layout-overview/adaptive-design)与 [Android 窗口分级](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes)按可用宽度分级。紧凑小于 600 dp，后面四档的起点分别是 600、840、1200、1600 dp。短横屏还要检查高度。
- [字阶](https://m3.material.io/styles/typography/type-scale-tokens)与 [AndroidX 默认实现](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt)的 body large 为 16/24 sp，headline small 为 24/32 sp。sp 会随用户设置变化。
- [按钮规格](https://m3.material.io/components/buttons/specs)与 [Android 可访问性](https://developer.android.com/develop/ui/compose/accessibility/api-defaults)把触控区域设为至少 48×48 dp。图标可小，邻近命中区不能重叠。
- [Material Web 颜色](https://material-web.dev/theming/color/)将 primary 与 on-primary、surface 与 on-surface 配对。[Compose 主题](https://developer.android.com/develop/ui/compose/designsystems/material3)允许调整圆角，区分色调层次和投影。

## 网页起点由本技能选择

[material.css](../assets/material.css) 借用分级数值，单位为 CSS px。列数、紫色主题、胶囊按钮、容器圆角和阴影均可按品牌调整。优先使用项目的 M3 主题，勿把旧版固定列数标为 M3 要求。验收触控、横屏、键盘与双栏切换后的选中状态。
