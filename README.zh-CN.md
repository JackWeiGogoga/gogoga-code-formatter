# gogoga Code Formatter

[English](README.md)

gogoga Code Formatter 为 [gogoga Code Block](https://github.com/JackWeiGogoga/gogoga-codeblock) 的围栏代码块提供离线格式化。启用两个插件后，可以点击代码块标题栏的格式化按钮，使用 `Shift+Alt+F`，或在命令面板执行「格式化当前代码块」。格式化引擎随插件打包，在本地处理代码。

## 安装

需要 Obsidian 1.8.7 或更高版本，以及 [gogoga Code Block 0.1.0 或更高版本](https://github.com/JackWeiGogoga/gogoga-codeblock/releases/tag/0.1.0)。

从同一个 [Formatter Release](https://github.com/JackWeiGogoga/gogoga-code-formatter/releases/latest) 下载 `main.js` 和 `manifest.json`，拷贝到库内的 `.obsidian/plugins/gogoga-code-formatter/`。按 [Code Block 安装说明](https://github.com/JackWeiGogoga/gogoga-codeblock/blob/main/README.zh-CN.md) 安装主插件，然后在「设置 → 第三方插件」中启用两个插件。

## 支持的语言

| 引擎 | 语言 |
| --- | --- |
| Prettier | JavaScript、JSX、TypeScript、TSX、DataviewJS、JSON、JSONC、JSON5、CSS、SCSS、Less、HTML、Vue、YAML、Markdown、GraphQL |
| Prettier 扩展 | Java、PHP、XML |
| Clang-Format | C、C++、C#、Objective-C |
| Ruff | Python |
| gofmt | Go |
| rustfmt | Rust |
| shfmt | Bash，围栏语言写作 `bash` |
| SQL Formatter | SQL、MySQL、PostgreSQL、SQLite、PL/SQL、T-SQL、MariaDB、BigQuery、Snowflake、Redshift、DuckDB、Hive、Spark SQL、Trino |

引擎报告语法错误时，代码保持原样，Code Block 会显示诊断。Rust 片段需要是函数等完整条目。Clang-Format 也可以处理部分不完整片段。

## 从源码构建

使用与发布工作流一致的 Node.js 24.14.1 和 pnpm 10.33.0。

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm test
pnpm build
```

安装文件为 `dist/main.js` 和 `dist/manifest.json`。首发源码提取自 [Code Block 0.1.0 的公开快照](https://github.com/JackWeiGogoga/gogoga-codeblock/tree/ac4cd528740aadd54a27799f72a61e23d1aa534b)。

项目采用 [MIT 许可](LICENSE)。安装附件内包含[格式化依赖许可声明](docs/third-party-notices.txt)和 [fflate 许可声明](docs/third-party-gzip-notice.txt)。
