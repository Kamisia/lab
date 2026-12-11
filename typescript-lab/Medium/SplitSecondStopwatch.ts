export type StopwatchState = "ready" | "running" | "stopped";

function formatTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}

function parseTime(duration: string): number {
  if (!/^\d{2,}:[0-5]\d:[0-5]\d$/.test(duration)) {
    throw new Error("duration must use HH:MM:SS format");
  }

  const [hours = 0, minutes = 0, seconds = 0] = duration.split(":").map(Number);
  return hours * 3600 + minutes * 60 + seconds;
}

export class SplitSecondStopwatch {
  private stopwatchState: StopwatchState = "ready";
  private currentLapTime = 0;
  private lapTimes: number[] = [];

  public get state(): StopwatchState {
    return this.stopwatchState;
  }

  public get currentLap(): string {
    return formatTime(this.currentLapTime);
  }

  public get total(): string {
    return formatTime(
      this.lapTimes.reduce((sum, lapTime) => sum + lapTime, 0) +
      this.currentLapTime
    );
  }

  public get previousLaps(): readonly string[] {
    return this.lapTimes.map(formatTime);
  }

  public start(): void {
    if (this.stopwatchState === "running") {
      throw new Error("cannot start an already running stopwatch");
    }
    this.stopwatchState = "running";
  }

  public stop(): void {
    if (this.stopwatchState !== "running") {
      throw new Error("cannot stop a stopwatch that is not running");
    }
    this.stopwatchState = "stopped";
  }

  public lap(): void {
    if (this.stopwatchState !== "running") {
      throw new Error("cannot lap a stopwatch that is not running");
    }
    this.lapTimes.push(this.currentLapTime);
    this.currentLapTime = 0;
  }

  public reset(): void {
    if (this.stopwatchState !== "stopped") {
      throw new Error("cannot reset a stopwatch that is not stopped");
    }
    this.currentLapTime = 0;
    this.lapTimes = [];
    this.stopwatchState = "ready";
  }

  public advanceTime(duration: string): void {
    const seconds = parseTime(duration);

    if (this.stopwatchState === "running") {
      this.currentLapTime += seconds;
    }
  }
}
