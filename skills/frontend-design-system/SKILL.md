---
name: frontend-design-system
description: "前端开发、页面改版、组件样式、响应式布局和视觉修复时使用。先选一套设计体系，再检查桌面、平板、手机截图和交互。Use for frontend UI implementation, responsive CSS, design system selection and visual QA. Preserve existing themes, inspect real browser screenshots, repair and retest. Skip backend-only, nonvisual and native-only tasks."
license: MIT
metadata:
  version: "1.0.0"
---

# 先定体系，再以浏览器结果交付

把本文件所在目录记作 `S`，按实际安装位置解析后续相对路径。工程目录和 S 分开，禁止让产品依赖本机技能路径。用用户的语言交流，保留项目的界面语言。

1. 写前端代码前读 [DESIGN.md](DESIGN.md)，再读项目适用的规则、设计文件和主题入口。查看相邻页面、组件实现、真实文案和既有测试。修改老页面先保留相同窗口下的原状。只有评审权限时只记录问题。
2. 按 DESIGN.md 用产品任务、用户和输入设备、技术栈、已有视觉证据确定唯一主体系。读选中的参考页和变量文件。简述依据及保留的例外，决定明确就直接做。已有项目规范足够时直接沿用。
3. 在原有主题和组件中实现，保持导航、数据、键盘顺序及业务状态。新项目把选择和例外写到项目的设计文档；小修无需新建文件。不要引入第二套组件库或覆盖项目设计文档。
4. 页面可运行后执行 [浏览器验收](references/acceptance.md)。优先复用项目测试，缺失的用 [audit.mjs](scripts/audit.mjs) 补足。实际打开桌面、平板、手机截图，走关键路径。脚本退出成功只能证明自动检查结果。
5. 开发或修复任务中主动修正发现的问题。先复现，改导致问题的布局、组件、主题或事件处理，再按相同数据和状态重跑失败项及全部三端。检查邻近断点和关联功能。若不能再推进，保留失败证据并说明原因。
6. 交付主体系及理由、实测浏览器与窗口、操作结果、修复前后差异和截图位置。分清模拟窗口和实体设备、自动检测和看图判断。缺任一端的实际渲染、关键交互或看图复核，明确标为未验收。
