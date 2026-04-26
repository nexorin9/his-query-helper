# HIS Query Helper

HIS 查询辅助工具——帮助信息科快速查询和分析 HIS 日志、接口状态、异常报警的小工具。

## 功能特性

- 日志解析：支持常见 HIS 接口日志格式（时间戳 + 级别 + 内容）
- 异常检测：基于规则引擎检测接口超时、错误码、非 200 响应
- 统计报告：按接口、按时间汇总异常，支持 CSV/JSON 输出
- CLI 工具：通过命令行快速分析日志文件
- Web 界面：启动本地 Web 服务可视化查看分析结果

## 快速开始

```bash
# 分析日志
npm run analyze -- --input data/sample-his-logs.json

# 启动 Web 界面
npm run serve
```

## 项目结构

```
his-query-helper/
├── bin/                    # CLI 入口
│   └── his-query-helper.js
├── lib/                    # 核心模块
│   ├── log-parser.js       # 日志解析
│   ├── anomaly-detector.js # 异常检测
│   └── report-generator.js # 报告生成
├── data/                   # 示例数据
├── .gitignore
├── README.md
└── package.json
```

## 使用说明

### analyze 命令

```bash
node bin/his-query-helper.js analyze --input <日志文件> --output <输出文件> --format <csv|json>
```

### serve 命令

```bash
node bin/his-query-helper.js serve --port <端口号>
```

---

## 支持作者

如果您觉得这个项目对您有帮助，欢迎打赏支持！
Wechat:gdgdmp
![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| 币种 | 地址 |
|------|------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |
