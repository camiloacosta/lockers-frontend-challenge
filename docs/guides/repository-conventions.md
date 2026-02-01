# Repository Conventions

- Use domain-friendly names: `list()` over `findAll()`, `get()` over `findById()`
- Repository implementations live in `src/infra/repositories/`
- Contracts (interfaces) live in `src/modules/<module>/contracts/`

For the repository pattern and AppContext, see [ADR 0008 – Repositories and App Context](../adr/0008-repositories-app-context.md).
