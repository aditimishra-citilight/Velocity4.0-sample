export type StatusIndicatorColor = 'red' | 'yellow' | 'green' | 'grey' | 'orange' | 'blue' | 'black';

export interface StatusCardItem {
  id: string;
  label: string;
  count: number;
  indicatorColor: StatusIndicatorColor;
}
