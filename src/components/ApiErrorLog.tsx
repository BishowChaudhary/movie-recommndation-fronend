import { useEffect, useState } from "react";
import { AlertCircle, Clock, X } from "lucide-react";
import { API_ERROR_LOG_EVENT, ApiErrorLog, clearApiErrorLogs, getApiErrorLogs } from "@/services/api";
import { Button } from "@/components/ui/button";

const SESSION_START_TIME = Date.now();

export function ApiErrorLogPanel() {
  const [logs, setLogs] = useState<ApiErrorLog[]>([]);

  useEffect(() => {
    const sync = () => {
      const allLogs = getApiErrorLogs();
      const sessionLogs = allLogs.filter(
        (log) => new Date(log.timestamp).getTime() >= SESSION_START_TIME - 2000
      );
      setLogs(sessionLogs);
    };
    sync();
    window.addEventListener(API_ERROR_LOG_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(API_ERROR_LOG_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (!logs.length) return null;

  const latest = logs[0];
  const callTime = latest.durationMs !== undefined ? `${latest.durationMs} ms` : "not captured";

  return (
    <div className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 gap-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <div className="min-w-0 space-y-1">
            <p className="font-medium text-destructive">
              {latest.status ? `API ${latest.status}` : "API error"}: {latest.message}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {latest.method} {latest.url}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {callTime}
              </span>
              <span>{new Date(latest.timestamp).toLocaleString()}</span>
            </div>
            {latest.details && <p className="text-xs text-muted-foreground">{latest.details}</p>}
          </div>
        </div>
        <Button type="button" variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={clearApiErrorLogs}>
          <X className="h-4 w-4" />
          <span className="sr-only">Clear API error log</span>
        </Button>
      </div>
    </div>
  );
}
