/**
 * 统计报告模块
 * 生成统计报告：按接口、按时间汇总异常，支持 CSV/JSON 输出
 */

export function generateReport(logs, anomalies) {
  const totalLogs = logs.length;
  const totalAnomalies = anomalies.length;
  const anomalyRate = totalLogs > 0 ? ((totalAnomalies / totalLogs) * 100).toFixed(2) : 0;

  // 按类型分组
  const byType = {};
  for (const a of anomalies) {
    byType[a.type] = (byType[a.type] || 0) + 1;
  }

  // 按严重程度分组
  const bySeverity = { HIGH: 0, MEDIUM: 0, LOW: 0 };
  for (const a of anomalies) {
    bySeverity[a.severity] = (bySeverity[a.severity] || 0) + 1;
  }

  // 按时间汇总（小时）
  const byHour = {};
  for (const log of logs) {
    const hour = log.timestamp.substring(0, 13); // YYYY-MM-DDTHH
    byHour[hour] = (byHour[hour] || 0) + 1;
  }

  return {
    summary: {
      totalLogs,
      totalAnomalies,
      anomalyRate: `${anomalyRate}%`
    },
    byType,
    bySeverity,
    byHour,
    anomalies: anomalies.slice(0, 100) // 限制数量
  };
}

export function formatCSV(report) {
  const lines = ['类型,数量'];
  for (const [type, count] of Object.entries(report.byType)) {
    lines.push(`${type},${count}`);
  }
  return lines.join('\n');
}

export function formatJSON(report) {
  return JSON.stringify(report, null, 2);
}
