import { AppContext } from "@/modules/shared/types"
import { LockerId } from "../domain"

export const getNextFreeSlot = async (ctx: AppContext, lockerId: LockerId) => {
  const locker = await ctx.lockerRepository.get(lockerId)
  if (!locker) {
    throw new Error("Locker not found")
  }

  for (let slot = 1; slot <= locker.slots; slot++) {
    if (!locker.occupiedSlots.has(slot)) {
      return slot
    }
  }

  return null
}
