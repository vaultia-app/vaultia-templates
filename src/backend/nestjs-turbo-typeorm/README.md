# NestJS + Turborepo + TypeORM

A small Bun workspace for a NestJS API. It includes a PostgreSQL connection, migration setup, shared Zod contracts, shared NestJS decorators/interceptors/middleware/configuration, a feature module example, base repository and service classes, and a consistent error response.

## Requirements

- Node.js 22+
- Bun 1.3+
- PostgreSQL

## Start

```bash
cp apps/api/.env.example apps/api/.env
bun install
bun run db:up
bun run db:migrate
bun run dev
```

The API listens on `http://localhost:3001`. Swagger is available at `/docs`; health check is `/api/health`.

## Workspace layout

```text
apps/api/                 NestJS application
  src/modules/users/       Example feature module
packages/contracts/       Runtime schemas and inferred API types
packages/database/        Drizzle schema, migration config, SQL migrations, and snapshots
packages/nestjs-common/   Shared errors, pipes, base classes, decorators, middleware, interceptors, constants, enums, and utilities
```

Each feature owns its controller, service, repository, entity, and module. Keep cross-feature behavior behind exported service methods; avoid building a global service locator.

## Contracts

Define request and response schemas in `packages/contracts`. Infer TypeScript types from those schemas instead of maintaining a second type definition. Parse incoming payloads with the shared schema in a Nest pipe or DTO, and use the response schema in API clients and tests.

## Shared NestJS utilities

Import shared framework utilities from `@repo/nestjs-common`. `configureHttp(app)` installs the API prefix, request IDs, a request logging interceptor, and the global validation pipe. The package also exports `AppException`, `AppExceptionFilter`, `ZodValidationPipe`, `BaseRepository`, `BaseService`, `ErrorCode`, and `APP_CONSTANTS`. `@RequestId()` reads the request ID and `@CurrentUser()` reads `request.user` after authentication middleware or a guard attaches it. `@Public()` writes public-route metadata; add a guard that reads `IS_PUBLIC_KEY` before relying on that marker for authorization. Put reusable helpers in `packages/nestjs-common/src/utils` and export them from `src/index.ts`.

## Persistence

Entities are registered explicitly in `TypeOrmModule.forFeature`. `BaseRepository` provides common CRUD operations over a TypeORM repository, while feature repositories add domain-specific queries. `BaseService` keeps common CRUD behavior small; override or use feature methods when business rules need orchestration. TypeORM handles application queries; Drizzle Kit in `packages/database` owns schema migrations and snapshots. Keep `packages/database/src/schema.ts` aligned with the TypeORM entities, then run `bun run db:generate` and commit both the SQL migration and snapshot. `synchronize` is disabled.

## Errors

Throw `AppException` for expected application errors with a stable code and HTTP status. The global filter returns `{ statusCode, code, message, path, timestamp }`. Nest's standard HTTP exceptions are also converted to the same shape. Unexpected errors are logged and returned as a generic 500 response.

## Commands

```bash
bun run dev             # watch API
bun run build           # build all workspace packages
bun run typecheck       # TypeScript checks
bun run lint            # ESLint
bun run db:up           # start local PostgreSQL
bun run db:down          # stop local PostgreSQL
bun run db:migrate      # apply Drizzle SQL migrations
bun run db:generate     # generate a migration and snapshot from packages/database/src/schema.ts
```

Set `DATABASE_URL` in `apps/api/.env`. Never enable TypeORM schema synchronization outside throwaway local experiments.
