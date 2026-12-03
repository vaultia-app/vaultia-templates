# @packages/contracts

Shared contracts between services and clients. Today it holds the **error contract**: one error shape, the same over every transport, plus an adapter per transport that maps it to that transport's wire format. Framework-free: it runs in the browser, Node, Bun, and Next.js.

## Layout

```
src/
├── constants/   ERROR_CODES, RETRYABLE_ERROR_CODES
├── types/       JsonValue, JsonObject (what may cross a transport)
├── utils/       isRecord, nonEmptyString (internal helpers)
├── core/        transport-agnostic: no HTTP status, no wire format
│   ├── error/   ContractError, FieldError, ErrorCode, AppError, createError, toAppError
│   └── result/  Result<T>, ok, fail, runSafely
├── http/        adapter: ContractError ↔ RFC 9457 Problem Details, status mapping, HttpError
└── action/      adapter: Server Action results (ActionResult, runAction)
```

| Entry                        | For                                        |
| ---------------------------- | ------------------------------------------ |
| `@packages/contracts`        | `core`, `constants`, `types`: use anywhere |
| `@packages/contracts/http`   | HTTP clients, Route Handlers, mock servers |
| `@packages/contracts/action` | Next.js Server Actions                     |

**Add a transport** (WebSocket, SSE, a queue) as a new folder next to `http/` with its own entry in `package.json`. It maps `ContractError` to and from its wire format and never changes `core/`. Clients keep handling only `ContractError` and `AppError`.

## The error contract

```ts
interface ContractError {
  code: ErrorCode; // stable snake_case code: clients branch and translate on this
  message?: string; // English, developer-facing; never shown to end users
  fields?: FieldError[]; // per-field problems for validation_failed: { field, code, message? }
  traceId?: string; // correlates with server logs
  meta?: JsonObject; // extra machine-readable data, e.g. { retryAfter: 30 }
}
```

### Error codes

| Code                  | HTTP status | When                                                           |
| --------------------- | ----------- | -------------------------------------------------------------- |
| `bad_request`         | 400         | Malformed request.                                             |
| `unauthenticated`     | 401         | Not signed in, or the session expired.                         |
| `forbidden`           | 403         | Signed in but not allowed.                                     |
| `not_found`           | 404         | The resource does not exist.                                   |
| `conflict`            | 409         | Clashes with the current state (duplicate, stale version).     |
| `validation_failed`   | 422         | One or more fields are invalid; see `fields`.                  |
| `rate_limited`        | 429         | Too many requests. Retryable.                                  |
| `internal`            | 500         | Unexpected server error. Never carries internal details.       |
| `service_unavailable` | 503         | The server or a dependency is down (also from 502). Retryable. |
| `timeout`             | 504         | Too slow (also from 408 and client-side aborts). Retryable.    |
| `network_error`       | —           | Client-side: the server could not be reached. Retryable.       |
| `unknown`             | —           | Client-side: anything else.                                    |

Backends may add domain codes (`todo_title_taken`); over HTTP they default to status 400 unless the server sets one.

### Rules

1. `code` is public API: never rename or reuse a code. Add new codes instead; removing one is a breaking change.
2. `message` is for developers, in English. User-facing text comes from the client's translation of `code` (`apps/web/src/shared/locales/<locale>/errors.yaml`).
3. Errors never carry stack traces, SQL, or other internals; log them with the `traceId`.
4. `meta` must be JSON-serializable so every transport can carry it.

## HTTP adapter

Every HTTP error response is Problem Details with `Content-Type: application/problem+json`:

```json
{
  "type": "about:blank",
  "title": "Validation failed",
  "status": 422,
  "detail": "title must not be empty",
  "code": "validation_failed",
  "errors": [{ "field": "title", "code": "required" }],
  "traceId": "4bf92f3577b34da6"
}
```

Mapping: `detail` ↔ `message`, `errors` ↔ `fields`; `code`, `traceId`, `meta` as is; `type`, `title`, `status`, `instance` are HTTP-only.

| Export                                           | Use it to                                                                                         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `errorFromResponse(response)`                    | Turn any non-2xx `Response` into an `HttpError`, even if its body ignores the contract.           |
| `problemResponse(error, options?)`               | Send a conforming error from a Route Handler: `return problemResponse(createError('not_found'))`. |
| `toProblem(error)`, `fromProblem(status, body)`  | Lower-level mapping.                                                                              |
| `statusForCode`, `codeForStatus`, `titleForCode` | The status table.                                                                                 |

## Server Action adapter

Errors thrown from a Server Action are masked in production, so actions return `ActionResult<T>` (`{ ok: true, data } | { ok: false, error: ContractError }`). `runAction(body, options)` keeps an `AppError`'s ContractError and turns anything else into `internal` without details, after passing it to `onUnexpectedError`. Pass `unstable_rethrow` from `next/navigation` as `rethrow` so `redirect()` and `notFound()` keep working.

## Use in apps/web

The app wraps the package's values in `@/shared/api`. Its types are global, under the `Vaultia` namespace (`Vaultia.ContractError`, `Vaultia.ActionResult<T>`…, declared in `apps/web/types/vaultia.d.ts`), so they need no import:

```ts
// Fetching: every failure is an AppError (HttpError for error responses)
const todos = await http<Todo[]>('/todos');

// Server Action
export async function addTodoAction(title: string): Promise<Vaultia.ActionResult> {
  if (!title.trim()) return fail(createError('validation_failed', { fields: [{ field: 'title', code: 'required' }] }));
  return runAction(async () => {
    await createTodo(title);
  });
}

// Client: translated message by code
const errorMessage = useErrorMessage(); // @/shared/lib
const result = await addTodoAction(title);
if (!result.ok) toast.error(errorMessage(result.error));
```

## Tests

```bash
bun test
```
