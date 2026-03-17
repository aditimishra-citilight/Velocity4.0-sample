export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterConfig {
  id: string;
  label: string;
  placeholder: string;
  options: FilterOption[];
  selectedValue: string | null;
}
