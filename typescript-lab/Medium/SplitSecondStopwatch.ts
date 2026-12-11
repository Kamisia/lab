export type StopwatchState = "ready" | "running" | "stopped";

export class SplitSecondStopwatch {
  private stopwatchState: StopwatchState = "ready";
  private currentLapTime = 0;
  private lapTimes: number[] = [];

  public get state(): StopwatchState {
    return this.stopwatchState;
  }

  public get currentLap(): number {
    return this.currentLapTime;
  }

  public get total(): number {
    return (
      this.lapTimes.reduce((sum, lapTime) => sum + lapTime, 0) +
      this.currentLapTime
    );
  }

  public get previousLaps(): readonly number[] {
    return [...this.lapTimes];
  }

  public start(): void {
    if (this.stopwatchState === "running") {
      throw new Error("Cannot start an already running stopwatch");
    }
    this.stopwatchState = "running";
  }

  public stop(): void {
    if (this.stopwatchState !== "running") {
      throw new Error("Cannot stop a stopwatch that is not running");
    }
    this.stopwatchState = "stopped";
  }

  public lap(): void {
    if (this.stopwatchState !== "running") {
      throw new Error("Cannot lap a stopwatch that is not running");
    }
    this.lapTimes.push(this.currentLapTime);
    this.currentLapTime = 0;
  }

  public reset(): void {
    if (this.stopwatchState !== "stopped") {
      throw new Error("Cannot reset a stopwatch that is not stopped");
    }
    this.currentLapTime = 0;
    this.lapTimes = [];
    this.stopwatchState = "ready";
  }

  public advanceTime(duration: number): void {
    if (!Number.isFinite(duration) || duration < 0) {
      throw new Error("Duration must be a finite, non-negative number");
    }

    if (this.stopwatchState === "running") {
      this.currentLapTime += duration;
    }
  }
}
