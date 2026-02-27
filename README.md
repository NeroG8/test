# 上海时间桌面时钟（EXE 安装版）

这是一个 **Windows 桌面应用**，启动后会显示上海时间（`Asia/Shanghai`），界面简洁，适合像桌面小组件一样常驻。

> 你不需要打开网页地址。安装后可直接从开始菜单或桌面快捷方式启动。

## 功能

- 显示上海时区的当前时间和日期
- 小窗口、简洁深色样式
- 窗口默认置顶（`alwaysOnTop`）

## 本地开发运行

```bash
npm install
npm start
```

## 打包成 Windows 安装包（EXE）

在 **Windows 环境** 下执行：

```bash
npm install
npm run dist:win
```

打包成功后，安装包会在：

```text
dist/
```

通常会生成 `ShanghaiClock Setup *.exe`（NSIS 安装程序）。

## 文件说明

- `main.js`：Electron 主进程，创建桌面窗口
- `index.html`：时钟页面结构
- `styles.css`：界面样式
- `app.js`：上海时区时钟逻辑
- `package.json`：依赖、运行脚本和 EXE 打包配置
