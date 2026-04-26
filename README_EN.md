# HIS Query Helper

HIS Query Assistant — a tool to help the IT department quickly query and analyze HIS logs, interface status, and anomaly alerts.

## Features

- Log Parsing: Supports common HIS interface log formats (timestamp + level + content)
- Anomaly Detection: Rule-based detection of interface timeouts, error codes, and non-200 responses
- Statistical Reports: Aggregates anomalies by interface and time, exports to CSV/JSON
- CLI Tool: Quickly analyze log files via command line
- Web Interface: Start a local web server to visualize analysis results

## Quick Start

```bash
# Analyze logs
npm run analyze -- --input data/sample-his-logs.json

# Start web interface
npm run serve
```

## Project Structure

```
his-query-helper/
├── bin/                    # CLI entry point
│   └── his-query-helper.js
├── lib/                    # Core modules
│   ├── log-parser.js       # Log parsing
│   ├── anomaly-detector.js # Anomaly detection
│   └── report-generator.js # Report generation
├── data/                   # Sample data
├── .gitignore
├── README.md
└── package.json
```

## Usage

### analyze command

```bash
node bin/his-query-helper.js analyze --input <log file> --output <output file> --format <csv|json>
```

### serve command

```bash
node bin/his-query-helper.js serve --port <port number>
```

---

## Support the Author

If you find this project helpful, feel free to buy me a coffee! ☕

![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| Chain | Address |
|-------|---------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |
