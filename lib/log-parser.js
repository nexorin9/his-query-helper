/**
 * HIS 日志解析模块
 * 支持常见 HIS 接口日志格式：时间戳 + 级别 + 内容
 */

export function parseLogLine(line) {
  // 支持多种日志格式
  // 格式1: [2024-01-01 10:00:00] [INFO] 接口调用: /api/patient/query 耗时 120ms
  // 格式2: 2024-01-01T10:00:00.000Z ERROR: 接口异常 /api/patient/query - timeout
  // 格式3: {"timestamp":"2024-01-01T10:00:00Z","level":"INFO","message":"..."}

  const formats = [
    // 格式1: [时间] [级别] 内容
    /^\[(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2})\]\s*\[(\w+)\]\s*(.+)$/,
    // 格式2: 时间 级别: 内容
    /^(\d{4}-\d{2}-\d{2}T[\d:.]+Z?)\s+(\w+):\s*(.+)$/,
  ];

  for (const format of formats) {
    const match = line.match(format);
    if (match) {
      return {
        timestamp: match[1],
        level: match[2].toUpperCase(),
        message: match[3].trim(),
        raw: line
      };
    }
  }

  // JSON 格式
  try {
    const json = JSON.parse(line);
    if (json.timestamp && json.level) {
      return {
        timestamp: json.timestamp,
        level: json.level.toUpperCase(),
        message: json.message || json.msg || line,
        raw: line
      };
    }
  } catch {
    // 不是 JSON
  }

  return null;
}

export function parseLogFile(content) {
  const lines = content.split('\n').filter(line => line.trim());
  const logs = [];

  // 尝试解析为 JSON 数组（整个文件是一个 JSON 数组）
  if (content.trim().startsWith('[')) {
    try {
      const jsonArray = JSON.parse(content);
      if (Array.isArray(jsonArray)) {
        for (const item of jsonArray) {
          if (item.timestamp && item.level) {
            logs.push({
              timestamp: item.timestamp,
              level: (item.level || 'INFO').toUpperCase(),
              message: item.message || item.msg || '',
              raw: JSON.stringify(item)
            });
          }
        }
        return logs;
      }
    } catch {
      // 解析失败，继续尝试按行解析
    }
  }

  for (const line of lines) {
    const parsed = parseLogLine(line);
    if (parsed) {
      logs.push(parsed);
    }
  }

  return logs;
}

export function filterByTimeRange(logs, startTime, endTime) {
  const start = startTime ? new Date(startTime) : null;
  const end = endTime ? new Date(endTime) : null;

  return logs.filter(log => {
    const logTime = new Date(log.timestamp);
    if (start && logTime < start) return false;
    if (end && logTime > end) return false;
    return true;
  });
}
