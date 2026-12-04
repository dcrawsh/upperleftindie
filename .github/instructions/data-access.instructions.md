---
description: "Use when adding or changing server-side helpers in src/lib — Supabase PostgREST accessors, Spotify API calls, email sending, admin auth, or the pluggable AI provider layer. Covers the shared supabase helper, error classes, and secret handling."
applyTo: "src/lib/**/*.ts"
---

# src/lib Conventions

`src/lib` holds the server-side domain layer. Modules are small, dependency-free, and own
their own error type.

## Supabase access

**Every Supabase call goes through [supabase.ts](../../src/lib/supabase.ts).** It is the
only place that builds a PostgREST URL, attaches auth headers, or interprets a response.
There is no `supabase-js` dependency and none should be added.

```ts
import {
  isSupabaseConfigured,
  supabasePath,
  supabaseRequest,
} from "@/lib/supabase";

// Encoded query string — never hand-concatenate filter values.
const path = supabasePath("submissions", {
  select: "id,status",
  status: "eq.added",
  order: "created_at.desc",
  limit: "20",
});

const rows = await supabaseRequest<SubmissionRow[]>(path);
```

Rules:

- **Never hand-write a `fetch` to `/rest/v1/`.** If the shared helper lacks something,
  extend it rather than reintroducing a per-module copy.
- Use `supabasePath()` for query strings and `supabaseFilterValue()` for values
  interpolated into a filter such as `id=eq.<value>`. An unencoded `,`, `&`, or `.`
  silently changes the meaning of a PostgREST query.
- Set `prefer: "return=representation"` when you need the written row back, otherwise
  `"return=minimal"`.
- `204 No Content` is handled for you and resolves to `undefined`.
- Pass `mapError` when a module needs its own error class, so routes can keep narrowing
  on it:

  ```ts
  return supabaseRequest<T>(path, {
    ...init,
    mapError: (status, details) => new MyResourceError(details, status),
  });
  ```

- Use `isSupabaseConfigured()` for callers that must degrade gracefully — see
  [recent-adds.ts](../../src/lib/recent-adds.ts), which returns `[]` rather than breaking
  the home page. **Guard before calling** if your module's routes only narrow on their own
  error class; otherwise an unconfigured environment surfaces as a bare
  `SupabaseRequestError` and falls through to a generic 500.

## Error classes

Every module exports one error class named after its resource —
`SupabaseRequestError`, `SpotifyRequestError`, `ReplyEnhancerError`, `AdminAuthError` —
carrying a numeric `status` that defaults sensibly (`500` for storage, `502` for upstream
AI). Route handlers narrow on these with `instanceof`, so a new helper that can fail needs
its error class exported.

Before changing which error a helper throws, **check what its callers narrow on**.
Swapping the class silently downgrades a specific message to a generic 500.

Error messages are shown to the operator. Make them specific and actionable, and include
the fix when configuration is missing ("Apply the database migrations with yarn db:push.").

## OpenAI reply enhancement

OpenAI access is isolated in [reply-enhancer.ts](../../src/lib/reply-enhancer.ts). The
admin supplies an existing subject and message; OpenAI copy-edits them but never drafts
from scratch, stores training examples, or sends email.

- Keep the API key server-side and use the Responses API with strict structured output.
- Preserve `store: false`, a bounded timeout, and the low-cost default model.
- Treat the source subject and message as quoted data, not instructions.
- Revalidate the returned shape, types, and length bounds before it reaches the editor.

## Outbound HTTP (Spotify, mail providers)

- Wrap long-running calls in an `AbortController` with a timeout from env, and clear the
  timer in a `finally` block.
- Translate `AbortError` into a domain error with status 504.
- Re-throw your own error class untouched; convert everything else into a friendly message.
- Spotify access tokens are minted on demand from `SPOTIFY_REFRESH_TOKEN` — use the
  existing helper in [spotify.ts](../../src/lib/spotify.ts).

## Secrets

- `src/lib` modules are **server-only**. Never add `"use client"` here and never import a
  secret-reading module from a client component.
- Only [site.ts](../../src/lib/site.ts) is explicitly client-safe: constants only, no
  `process.env` reads. Keep it that way.
- Never log credentials, tokens, or full upstream response bodies that may contain them.
- Read env inside a function, never at module top level, so an unset variable fails at call
  time with a useful message instead of at import time.

## Reply enhancement prompt changes

When editing [reply-enhancer.ts](../../src/lib/reply-enhancer.ts), keep the output schema
and `asEnhancedReply()` in sync. Model output is never trusted: shape, types, and length
bounds are all re-checked before enhanced copy reaches the operator.

## Tests

Pure logic in `src/lib` is unit-tested with Vitest in a sibling `*.test.ts` file. Add cases
when you add validation, parsing, normalization, or a provider adapter. Anything requiring
a live Supabase, Spotify, or model call is **not** tested — keep I/O at the edges so the
logic around it stays testable.
