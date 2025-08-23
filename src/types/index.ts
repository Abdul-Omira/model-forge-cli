export interface ModelInfo {
  name: string;
  path?: string;
  size: string;
  type: string;
  description?: string;
  url?: string;
  installed: boolean;
}

export interface BenchmarkResult {
  loadTime: number;
  inferenceTime: number;
  memoryUsage: number;
  tokensPerSecond: number;
}

export interface DownloadProgress {
  percent: number;
  transferred: number;
  total: number;
  speed: number;
  eta: number;
}