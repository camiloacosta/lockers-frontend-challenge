import { AppContext } from "@/modules/shared/types"
import { prismaLockerRepository } from "./repositories/prisma-locker-repository"

export const getAppContext = async (): Promise<AppContext> => {
  return {
    lockerRepository: prismaLockerRepository,
  }
}
