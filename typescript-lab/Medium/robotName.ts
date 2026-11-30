export class Robot {
  private static readonly nameCount = 26 * 26 * 1000;
  private static availableNames: number[] = [];
  private static initialized = false;
  private currentName: string | undefined;

  public get name(): string {
    if (this.currentName === undefined) {
      this.currentName = Robot.generateName();
    }

    return this.currentName;
  }

  public resetName(): void {
    this.currentName = undefined;
  }

  public static releaseNames(): void {
    Robot.availableNames = [];
    Robot.initialized = false;
  }

  private static generateName(): string {
    if (!Robot.initialized) {
      Robot.availableNames = Array.from(
        { length: Robot.nameCount },
        (_, index) => index,
      );
      Robot.initialized = true;
    }

    const remaining = Robot.availableNames.length;
    if (remaining === 0) {
      throw new Error("All robot names have been assigned.");
    }

    const index = Math.floor(Math.random() * remaining);
    const identifier = Robot.availableNames[index]!;
    Robot.availableNames[index] = Robot.availableNames[remaining - 1]!;
    Robot.availableNames.pop();

    const letters = Math.floor(identifier / 1000);
    const firstLetter = String.fromCharCode(65 + Math.floor(letters / 26));
    const secondLetter = String.fromCharCode(65 + (letters % 26));
    const digits = String(identifier % 1000).padStart(3, "0");

    return `${firstLetter}${secondLetter}${digits}`;
  }
}
