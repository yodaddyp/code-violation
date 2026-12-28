export default function mustNotReportOverloads(value: string): void;
export default function mustNotReportOverloads(value: number): void;
export default function mustNotReportOverloads(value: unknown): void {
  String(value);
}
