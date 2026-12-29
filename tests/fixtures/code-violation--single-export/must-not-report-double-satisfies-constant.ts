export const answer = 42 satisfies number satisfies number;

export function mustNotReportDoubleSatisfiesConstant(): number {
  return answer;
}
