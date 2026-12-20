# gogoga Code Formatter

[简体中文](README.zh-CN.md)

gogoga Code Formatter provides offline formatting for fenced code blocks in [gogoga Code Block](https://github.com/JackWeiGogoga/gogoga-codeblock). Enable both plugins. Code Block provides the title bar button, the `Shift+Alt+F` shortcut and the **Format current code block** command. The formatter bundles its engines and processes snippets locally.

## Install

Requires Obsidian 1.8.7 or later and [gogoga Code Block 0.1.0 or later](https://github.com/JackWeiGogoga/gogoga-codeblock/releases/tag/0.1.0).

Download `main.js` and `manifest.json` from the same [Formatter release](https://github.com/JackWeiGogoga/gogoga-code-formatter/releases/latest). Copy them to `.obsidian/plugins/gogoga-code-formatter/` in your vault, then enable both plugins under **Settings → Community plugins**. Follow the [Code Block installation instructions](https://github.com/JackWeiGogoga/gogoga-codeblock#install) for its files.

## Supported languages

| Engine | Languages |
| --- | --- |
| Prettier | JavaScript, JSX, TypeScript, TSX, DataviewJS, JSON, JSONC, JSON5, CSS, SCSS, Less, HTML, Vue, YAML, Markdown, GraphQL |
| Prettier plugins | Java, PHP, XML |
| Clang-Format | C, C++, C#, Objective-C |
| Ruff | Python |
| gofmt | Go |
| rustfmt | Rust |
| shfmt | Bash, using a fence tagged `bash` |
| SQL Formatter | SQL, MySQL, PostgreSQL, SQLite, PL/SQL, T-SQL, MariaDB, BigQuery, Snowflake, Redshift, DuckDB, Hive, Spark SQL, Trino |

When the engine reports a syntax error, the snippet stays unchanged and Code Block displays the diagnostic. Rust snippets need a complete item such as a function. Clang-Format can also format some incomplete fragments.

## Build from source

Use Node.js 24.14.1 and pnpm 10.33.0, the same versions used by the release workflow.

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm test
pnpm build
```

The installable files are `dist/main.js` and `dist/manifest.json`. The first release was extracted from the [public Code Block 0.1.0 snapshot](https://github.com/JackWeiGogoga/gogoga-codeblock/tree/ac4cd528740aadd54a27799f72a61e23d1aa534b).

The project uses the [MIT license](LICENSE). The bundle includes the [formatter dependency notices](docs/third-party-notices.txt) and [fflate notice](docs/third-party-gzip-notice.txt).
