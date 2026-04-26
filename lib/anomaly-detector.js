/**
 * 异常检测模块
 * 基于规则检测接口异常：超时、错误码、非200响应
 */

export function detectAnomalies(logs) {
  const anomalies = [];
  const errorPatterns = [
    /timeout/i,
    /error/i,
    /fail/i,
    /exception/i,
    /超时/i,
    /错误/i,
    /异常/i,
  ];

  for (const log of logs) {
    // 检测错误级别
    if (log.level === 'ERROR' || log.level === 'WARN') {
      anomalies.push({
        type: 'ERROR_LEVEL',
        timestamp: log.timestamp,
        message: log.message,
        severity: log.level === 'ERROR' ? 'HIGH' : 'MEDIUM'
      });
      continue;
    }

    // 检测错误模式
    for (const pattern of errorPatterns) {
      if (pattern.test(log.message)) {
        // 排除正常的 info 日志
        if (log.level === 'INFO' && /info/i.test(log.message)) continue;
        anomalies.push({
          type: 'ERROR_PATTERN',
          timestamp: log.timestamp,
          message: log.message,
          severity: 'MEDIUM',
          pattern: pattern.source
        });
        break;
      }
    }

    // 检测超时模式
    const timeoutMatch = log.message.match(/耗时\s*(\d+)\s*ms/i);
    if (timeoutMatch) {
      const duration = parseInt(timeoutMatch[1]);
      if (duration > 5000) {
        anomalies.push({
          type: 'TIMEOUT',
          timestamp: log.timestamp,
          message: log.message,
          severity: 'HIGH',
          duration
        });
      }
    }
  }

  return anomalies;
}

export function groupAnomaliesByType(anomalies) {
  const grouped = {};
  for (const anomaly of anomalies) {
    if (!grouped[anomaly.type]) {
      grouped[anomaly.type] = [];
    }
    grouped[anomaly.type].push(anomaly);
  }
  return grouped;
}
