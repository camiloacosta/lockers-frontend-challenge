import { LockerId } from "@/modules/lockers/domain"
import { CreateOrderInput, OrderRepository } from "@/modules/orders/contracts"
import {
  AccessCode,
  Order,
  OrderId,
  OrderStatus,
} from "@/modules/orders/domain"
import type { OrderListItem } from "@/modules/orders/types"
import { Coordinates } from "@/modules/shared/value-objects"
import { db } from "../db"

type OrderWithLockerRow = {
  id: string
  userId: string
  status: string
  address: string
  lat: number
  lng: number
  lockerId: string
  lockerSlot: number
  accessCode: string | null
  createdAt: Date
  locker: { name: string }
}

function parseAccessCode(value: string | null): Order["accessCode"] {
  if (value == null || value.trim() === "") return null
  return AccessCode.create(value)
}

const toOrderListItem = (from: OrderWithLockerRow): OrderListItem => {
  return {
    id: from.id,
    userId: from.userId,
    address: from.address,
    lockerName: from.locker.name,
    lockerSlot: from.lockerSlot,
    status: from.status as OrderStatus,
    createdAt: from.createdAt,
  }
}

const toDomainOrder = (from: OrderWithLockerRow): Order => {
  return {
    id: from.id,
    userId: from.userId,
    status: from.status as OrderStatus,
    address: from.address,
    coordinates: Coordinates.create(from.lat, from.lng),
    lockerId: LockerId.create(from.lockerId),
    lockerSlot: from.lockerSlot,
    accessCode: parseAccessCode(from.accessCode),
    createdAt: from.createdAt,
  }
}

const create = async (input: CreateOrderInput): Promise<Order> => {
  const record = await db.order.create({
    data: {
      userId: input.userId,
      status: OrderStatus.IN_PROGRESS,
      address: input.address,
      lat: input.lat,
      lng: input.lng,
      lockerId: input.lockerId,
      lockerSlot: input.lockerSlot,
    },
  })

  return {
    id: record.id,
    userId: record.userId,
    status: record.status as OrderStatus,
    address: record.address,
    coordinates: Coordinates.create(record.lat, record.lng),
    lockerId: LockerId.create(record.lockerId),
    lockerSlot: record.lockerSlot,
    accessCode: parseAccessCode(record.accessCode),
    createdAt: record.createdAt,
  }
}

const list = async (): Promise<OrderListItem[]> => {
  const records = await db.order.findMany({
    include: {
      locker: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return records.map(toOrderListItem)
}

const listByUserId = async (userId: string): Promise<OrderListItem[]> => {
  const records = await db.order.findMany({
    where: { userId },
    include: {
      locker: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return records.map(toOrderListItem)
}

const find = async (id: OrderId): Promise<Order | null> => {
  const record = await db.order.findUnique({
    where: {
      id: id.value,
    },
    include: {
      locker: true,
    },
  })

  return record ? toDomainOrder(record) : null
}

const updateStatus = async (
  id: OrderId,
  status: OrderStatus,
): Promise<void> => {
  await db.order.update({
    where: {
      id: id.value,
    },
    data: {
      status,
    },
  })
}

const setAccessCode = async (
  id: OrderId,
  accessCode: AccessCode,
): Promise<void> => {
  await db.order.update({
    where: {
      id: id.value,
    },
    data: {
      accessCode: accessCode.value,
    },
  })
}

export const prismaOrderRepository: OrderRepository = {
  list,
  listByUserId,
  create,
  find,
  updateStatus,
  setAccessCode,
}
