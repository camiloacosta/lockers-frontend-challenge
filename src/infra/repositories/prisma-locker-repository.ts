import {
  CreateLockerInput,
  LockerRepository,
} from "@/modules/lockers/contracts"
import { Locker, LockerId } from "@/modules/lockers/domain"
import { Coordinates } from "@/modules/shared/value-objects"
import { db } from "../db"
import { Locker as PrismaLocker } from "../prisma/generated/prisma/client"

const OCCUPIED_SLOT_ORDER_STATUSES = ["IN_PROGRESS", "DELIVERED"] as const

const toDomain = (
  from: PrismaLocker,
  occupiedSlots = new Set<number>(),
): Locker => {
  return {
    id: LockerId.create(from.id),
    name: from.name,
    address: from.address,
    coordinates: Coordinates.create(from.lat, from.lng),
    slots: from.slots,
    occupiedSlots,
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
    include: {
      orders: {
        where: {
          status: { in: [...OCCUPIED_SLOT_ORDER_STATUSES] },
        },
        select: { lockerSlot: true },
      },
    },
  })

  return records.map((record) => {
    const occupiedSlots = new Set(record.orders.map((o) => o.lockerSlot))
    return toDomain(record, occupiedSlots)
  })
}

const get = async (id: LockerId) => {
  const record = await db.locker.findUnique({
    where: {
      id: id.value,
    },
    include: {
      orders: {
        where: {
          status: { in: [...OCCUPIED_SLOT_ORDER_STATUSES] },
        },
        select: { lockerSlot: true },
      },
    },
  })

  if (!record) return null
  const occupiedSlots = new Set(record.orders.map((o) => o.lockerSlot))
  return toDomain(record, occupiedSlots)
}

export const prismaLockerRepository: LockerRepository = {
  create,
  list,
  get,
}
