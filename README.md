# [Povgame Admin](https://github.com/povgame/povgame-admin)
基于 Vue 3.5 + Vite + TypeScript 开发的 povgame 管理台（:5174），管用户 / 租户 / 产品 / 内容，只给管理员看。

- 起：`npm i && npm run dev`
- 构建：`npm run build`（先 `vue-tsc` 类型检查，再 vite 打包到 `dist/`）
- `src/pages/`、`src/ui/`、`src/api/` 全是空目录：不给页面、不给组件、不封请求层
- 与 web 不共享代码（D2），自己一套

骨架只到「能启动」。

## 代码风格

统一走 `npm run format`（prettier，规则在 `.prettierrc.json` + `.editorconfig`）；
提交前用 `npm run format:check` 确认没有跑偏。手写时不要手动压行、不要混排引号。

## 许可证

本项目采用 [Business Source License 1.1（BSL 1.1）](LICENSE)，具体条款请参阅 [LICENSE 文件](LICENSE)。
