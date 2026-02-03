import { AppContext } from "@/modules/shared/types"

export const getFreeLockers = async (ctx: AppContext) => {
  const lockers = await ctx.lockerRepository.list()
  return lockers.filter((locker) => locker.occupiedSlots.size < locker.slots)
}
