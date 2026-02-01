import { AppContext } from "@/modules/shared/types"
import { prismaLockerRepository } from "./repositories/prisma-locker-repository"
import { prismaOrderRepository } from "./repositories/prisma-order-repository"

export const getAppContext = async (): Promise<AppContext> => {
  return {
    lockerRepository: prismaLockerRepository,
    orderRepository: prismaOrderRepository,
  }
}
