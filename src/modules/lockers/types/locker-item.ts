export interface LockerItem {
  id: string
  name: string
  address: string
  coordinates: {
    latitude: number
    longitude: number
  }
  slots: number
}
