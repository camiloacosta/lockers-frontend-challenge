import { Coordinates } from "@/modules/shared/value-objects"
import { Locker } from "../domain"

export interface CreateLockerInput {
  name: string
  address: string
  coordinates: Coordinates
  slots: number
}

export interface LockerRepository {
  create(input: CreateLockerInput): Promise<Locker>
  list(): Promise<Locker[]>
}
