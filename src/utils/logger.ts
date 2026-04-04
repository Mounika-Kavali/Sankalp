import log from "loglevel";

log.setLevel(process.env.NODE_ENV === "production" ? "warn" : "debug");

type LogLevel = "debug" | "info" | "warn" | "error";

const colorStyles: Record<LogLevel, string> = {
  debug: "color: #999;",
  info: "color: #2f81f7;",
  warn: "color: #f7b731;",
  error: "color: #eb3b5a;"
};

const formatLabel = (label: string, level: LogLevel): unknown[] => (process.env.NODE_ENV !== "production"
  ? [`%c${label}`, colorStyles[level]]
  : [label]);

export default function createLogger(prefix: string) {
  const context = `[${prefix.toUpperCase()}]`;

  const logWithLevel = (level: LogLevel) => (...args: unknown[]) => {
    const label = formatLabel(context, level);
    log[level](...label, ...args);
  };

  return {
    debug: logWithLevel("debug"),
    info: logWithLevel("info"),
    warn: logWithLevel("warn"),
    error: logWithLevel("error")
  };
}
