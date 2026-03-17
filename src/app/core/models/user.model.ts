export interface UserProfile {
  id: string;
  displayName: string;
  locationId: string | null;
  locationLabel: string;
  locations: { value: string; label: string }[];
}
