export class GradeSchool {
  private readonly gradeByStudent = new Map<string, number>();

  public add(name: string, grade: number): void {
    this.gradeByStudent.set(name, grade);
  }

  public grade(grade: number): string[] {
    return [...this.gradeByStudent]
      .filter(([, studentGrade]) => studentGrade === grade)
      .map(([name]) => name)
      .sort();
  }

  public roster(): Record<number, string[]> {
    const roster: Record<number, string[]> = {};
    const grades = [...new Set(this.gradeByStudent.values())].sort(
      (a, b) => a - b,
    );

    for (const grade of grades) {
      roster[grade] = this.grade(grade);
    }

    return roster;
  }
}
