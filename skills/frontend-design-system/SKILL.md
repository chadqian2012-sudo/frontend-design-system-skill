---
name: frontend-design-system
description: "所有前端 UI 开发和修改都使用，包括只改一个按钮文字、标题、提示语、无障碍名称或界面翻译。先读设计规范，改后实测桌面、平板和手机，逐张看图并操作相关流程。Use for frontend design system selection, responsive layout, styling, interactions, visual QA and UI copy changes, even a single label or localized string. Skip non-UI text such as internal notes, code comments and developer logs, backend-only logic and native-only apps."
license: MIT
metadata:
  version: "1.0.1"
---

# 先定体系，再以浏览器结果交付

把本文件所在目录记作 `S`，按实际安装位置解析后续相对路径。工程目录和 S 分开，禁止让产品依赖本机技能路径。用用户的语言交流，保留项目的界面语言。

按文字的实际用途判断。页面显示或读屏软件朗读的文案，即使只改一个字、来源是翻译表或 Markdown，也执行完整流程。仅改不进入界面的说明、注释或日志时跳过。

1. 任何 UI 改动前先读本文件、[DESIGN.md](DESIGN.md) 和项目适用的规则、设计文件和主题入口。查看相邻页面、组件实现、真实文案和既有测试。修改老页面先保留相同窗口下的原状。只有评审权限时只记录问题。
2. 按 DESIGN.md 用产品任务、用户和输入设备、技术栈、已有视觉证据确定唯一主体系。读选中的参考页和变量文件。简述依据及保留的例外，决定明确就直接做。已有项目规范足够时直接沿用。
3. 在原有主题和组件中实现，保持导航、数据、键盘顺序及业务状态。新项目把选择和例外写到项目的设计文档；小修无需新建文件。不要引入第二套组件库或覆盖项目设计文档。
4. 页面可运行后执行 [浏览器验收](references/acceptance.md)。优先复用项目测试，缺失的用 [audit.mjs](scripts/audit.mjs) 补足。实际打开桌面、平板、手机截图，逐端走关键路径。改文案时核对新文字、换行和控件可访问名称，操作受影响的控件并验证结果。脚本退出成功只能证明自动检查结果。
5. 开发或修复任务中主动修正发现的问题。先复现，改导致问题的布局、组件、主题或事件处理，再按相同数据和状态重跑失败项及全部三端。检查邻近断点和关联功能。若不能再推进，保留失败证据并说明原因。
6. 交付主体系及理由、实测浏览器与窗口、操作结果、修复前后差异和截图位置。分清模拟窗口和实体设备、自动检测和看图判断。缺任一端的实际渲染、关键交互或看图复核，明确标为未验收。
