export interface MustNotReportComponentProps {
  label: string;
}

export default function MustNotReportComponent(props: MustNotReportComponentProps): string {
  return props.label;
}
