# Carbon 让专业用户稳定地比较记录

适合高密度业务系统、监测、工单与批量操作。对齐标签与数值，数字使用等宽数字特性。筛选和批量动作靠近表格，表头与行保持节奏。灰阶区分嵌套表面，主要操作与状态颜色分工。选中、告警和失败均需独立于色彩的提示。

## 官方可核对的尺度

- [2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)以 8 px 为基本单元。320、672、1056、1312、1584 px 分别对应 4、8、16、16、16 列。每侧内边距 16 px，标准外边距依次为 0、16、16、16、24 px。相邻内容区常隔 32 px。
- [字体](https://carbondesignsystem.com/elements/typography/type-sets/)中效率型正文 body-01 是 IBM Plex Sans 14/20 px，展示型 body-02 是 16/24 px。[间距](https://carbondesignsystem.com/elements/spacing/overview/)支持比 8 px 更细的微调。
- [数据表](https://carbondesignsystem.com/components/data-table/style/)标准行高为 24、32、40、48、64 px。双行优先用 64 px，行与表头协调。[按钮](https://carbondesignsystem.com/components/button/style/)的常规图标为 16×16 px。
- [分层](https://carbondesignsystem.com/elements/color/overview/)有 White、Gray 10、Gray 90、Gray 100 主题。读取[角色变量](https://carbondesignsystem.com/elements/color/tokens/)，按背景层选前景，避免把不同层的颜色拼在一起。

## 网页起点由本技能选择

[carbon.css](../assets/carbon.css) 选用浅色工作区、直角、蓝色操作、48 px 默认行和浮层投影。网格边缘把外边距与内边距相加。相邻数据区可使用无缝紧凑网格。小屏可把次要字段放到详情，保持标识、关键值、状态、操作可见。若横向比较是业务必需，仅允许局部可聚焦的二维数据区滚动，检查键盘可达性。
