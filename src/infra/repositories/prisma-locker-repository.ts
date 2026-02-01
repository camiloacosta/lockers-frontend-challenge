import {
  CreateLockerInput,
  LockerRepository,
} from "@/modules/lockers/contracts"
import { Locker, LockerId } from "@/modules/lockers/domain"
import { Coordinates } from "@/modules/shared/value-objects"
import { db } from "../db"
import { Locker as PrismaLocker } from "../prisma/generated/prisma/client"

const toDomain = (from: PrismaLocker): Locker => {
  return {
    id: LockerId.create(from.id),
    name: from.name,
    address: from.address,
    coordinates: Coordinates.create(from.lat, from.lng),
    slots: from.slots,
  }
}

const create = async (input: CreateLockerInput) => {
  const record = await db.locker.create({
    data: {
      name: input.name,
      address: input.address,
      lat: input.coordinates.latitude,
      lng: input.coordinates.longitude,
      slots: input.slots,
    },
  })

  return toDomain(record)
}

const list = async () => {
  const records = await db.locker.findMany({
    orderBy: {
      createdAt: "asc",
    },
  })

  return records.map(toDomain)
}

const get = async (id: LockerId) => {
  const record = await db.locker.findUnique({
    where: {
      id: id.value,
    },
  })

  return record ? toDomain(record) : null
}

export const prismaLockerRepository: LockerRepository = {
  create,
  list,
  get,
}
