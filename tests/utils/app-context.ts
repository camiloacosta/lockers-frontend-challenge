import { vi } from "vitest"

import { getAppContext } from "@/infra/get-app-context"
import type { LockerRepository } from "@/modules/lockers/contracts"
import type { OrderRepository } from "@/modules/orders/contracts"
import type { AppContext } from "@/modules/shared/types"

/**
 * Creates a mock OrderRepository with vi.fn() for each method.
 * Override specific methods in tests as needed.
 */
export function createMockOrderRepository(): OrderRepository {
  return {
    list: vi.fn(),
    listByUserId: vi.fn(),
    create: vi.fn(),
    find: vi.fn(),
    updateStatus: vi.fn(),
    setAccessCode: vi.fn(),
  }
}

/**
 * Creates a mock LockerRepository with vi.fn() for each method.
 * Override specific methods in tests as needed.
 */
export function createMockLockerRepository(): LockerRepository {
  return {
    create: vi.fn(),
    list: vi.fn(),
    get: vi.fn(),
  }
}

export type MockAppContextOverrides = Partial<AppContext>

/**
 * Builds an AppContext with mock repositories for unit tests.
 * Pass overrides to replace specific repos or methods.
 */
export function buildMockAppContext(
  overrides: MockAppContextOverrides = {},
): AppContext {
  const lockerRepository =
    overrides.lockerRepository ?? createMockLockerRepository()
  const orderRepository =
    overrides.orderRepository ?? createMockOrderRepository()

  return {
    lockerRepository,
    orderRepository,
    ...overrides,
  }
}

/**
 * Builds an AppContext with real Prisma repositories for integration tests.
 * Requires DATABASE_URL to be set (e.g. by Testcontainers globalSetup and
 * load-database-url setup file) before any code imports from infra/db.
 */
export async function buildTestAppContext(): Promise<AppContext> {
  return getAppContext()
}
