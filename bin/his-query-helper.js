#!/usr/bin/env node

import { Command } from 'commander';
import { readFileSync } from 'fs';
import { parseLogFile } from '../lib/log-parser.js';
import { detectAnomalies } from '../lib/anomaly-detector.js';
import { generateReport, formatCSV, formatJSON } from '../lib/report-generator.js';

const program = new Command();

program
  .name('his-query-helper')
  .description('HIS查询辅助工具：帮助信息科快速查询和分析HIS日志、接口状态、异常报警')
  .version('1.0.0');

// analyze 命令
program
  .command('analyze')
  .description('分析HIS日志文件')
  .option('-i, --input <file>', '输入日志文件路径', 'data/sample-his-logs.json')
  .option('-o, --output <file>', '输出报告文件路径')
  .option('-f, --format <format>', '输出格式 (csv|json)', 'json')
  .action((options) => {
    try {
      const content = readFileSync(options.input, 'utf-8');
      const logs = parseLogFile(content);
      const anomalies = detectAnomalies(logs);
      const report = generateReport(logs, anomalies);

      let output;
      if (options.format === 'csv') {
        output = formatCSV(report);
      } else {
        output = formatJSON(report);
      }

      if (options.output) {
        import('fs').then(fs => {
          fs.writeFileSync(options.output, output);
          console.log(`报告已保存到: ${options.output}`);
        });
      } else {
        console.log(output);
      }

      console.log(`\n=== 分析结果 ===`);
      console.log(`总日志条数: ${report.summary.totalLogs}`);
      console.log(`异常条数: ${report.summary.totalAnomalies}`);
      console.log(`异常率: ${report.summary.anomalyRate}`);
      console.log(`\n按类型统计:`);
      for (const [type, count] of Object.entries(report.byType)) {
        console.log(`  ${type}: ${count}`);
      }
    } catch (err) {
      console.error('分析失败:', err.message);
      process.exit(1);
    }
  });

// serve 命令
program
  .command('serve')
  .description('启动Web界面查看分析结果')
  .option('-p, --port <port>', '端口号', '3000')
  .action(async (options) => {
    const http = await import('http');
    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head><title>HIS Query Helper</title></head>
        <body>
          <h1>HIS 查询辅助工具</h1>
          <p>Web界面简单示例 - 请使用CLI工具进行分析</p>
          <pre>npm run analyze -- --input data/sample-his-logs.json</pre>
        </body>
        </html>
      `);
    });
    server.listen(options.port, () => {
      console.log(`服务器已启动: http://localhost:${options.port}`);
    });
  });

program.parse(process.argv);
