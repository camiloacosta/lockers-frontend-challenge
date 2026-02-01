# Data Transfer

- **Domain entities stay server-side**: Classes like value objects (`LockerId`, `Coordinates`) cannot be serialized to Client Components
- **Use DTOs for client data**: Create plain object interfaces (e.g. `LockerListItem`) in server actions when data needs to reach the client
- **Transform in server actions**: Map domain entities to plain objects before returning to pages/components
