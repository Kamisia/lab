export class Clock {
  private readonly minutesSinceMidnight: number;

  constructor(hours: number, minutes: number = 0) {
    const minutesPerDay = 24 * 60;
    const totalMinutes = hours * 60 + minutes;

    this.minutesSinceMidnight =
      ((totalMinutes % minutesPerDay) + minutesPerDay) % minutesPerDay;
  }

  public toString(): string {
    const hours = Math.floor(this.minutesSinceMidnight / 60);
    const minutes = this.minutesSinceMidnight % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  }

  public plus(minutes: number): Clock {
    return new Clock(0, this.minutesSinceMidnight + minutes);
  }

  public minus(minutes: number): Clock {
    return new Clock(0, this.minutesSinceMidnight - minutes);
  }

  public equals(other: Clock): boolean {
    return this.minutesSinceMidnight === other.minutesSinceMidnight;
  }
}
