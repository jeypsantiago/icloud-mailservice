# ServiceMail Production Requirements

This app lets a customer enter a Hide My Email address and access password, then fetches only the emails tied to that generated address from the seller's destination mailbox.

## 1. Backend Server

The frontend must not connect to IMAP directly. A backend is required to:

- Store owner mailbox config securely.
- Connect to iCloud IMAP.
- Fetch messages.
- Parse email headers.
- Filter messages by generated Hide My Email alias.
- Validate client alias and password before returning any messages.

Recommended stack:

- Node.js backend: Fastify, Express, or Hono.
- IMAP library: `imapflow`.
- Email parser: `mailparser`.
- Realtime transport: WebSocket or Server-Sent Events.

## 2. Owner Mailbox Credentials

For iCloud Mail:

- IMAP host: `imap.mail.me.com`
- Port: `993`
- SSL/TLS: enabled
- Username: owner's iCloud email
- Password: Apple app-specific password

The owner must have:

- Apple Account with two-factor authentication enabled.
- App-specific password generated from Apple account settings.

## 3. Database

Persistent storage is required for:

- Owner account.
- Encrypted IMAP credentials.
- Generated Hide My Email aliases.
- Alias access passwords.
- Customer or service mapping.
- Indexed email metadata.
- Optional message body cache.

Good options:

- SQLite for MVP.
- Postgres for production.
- Prisma or Drizzle ORM.

## 4. Credential Encryption

Do not store IMAP passwords in plain text.

Required:

- Server-side encryption key.
- Encrypted app-specific password at rest.
- Mailbox credentials never exposed to the frontend.
- Environment variable such as `ENCRYPTION_KEY`.

## 5. Alias Access Model

Each generated email should have:

- Alias address.
- Default or per-alias access password.
- Customer or service label.
- Active or disabled status.

A single default password is acceptable for an MVP, but per-alias passwords are safer for production.

## 6. Email Fetching

The backend should:

- Connect to the seller destination inbox.
- Read IMAP folders, starting with Inbox.
- Parse these headers:
  - `To`
  - `Cc`
  - `Delivered-To`
  - `X-Original-To`
  - `Received`
- Match messages to the generated alias.
- Return only matched messages after password validation.

## 7. Realtime Updates

For no-refresh updates:

- Use IMAP IDLE when supported via `imapflow`.
- Fall back to polling every 15 to 60 seconds.
- Push updates to the browser with WebSocket or Server-Sent Events.

Flow:

```text
iCloud IMAP -> backend watcher -> alias matcher -> WebSocket/SSE -> client UI
```

## 8. Auth Separation

The app needs two separate surfaces:

- Client lookup: alias plus access password only.
- Owner/admin: real login required.

Owner admin should manage:

- Mailbox connection.
- Alias records.
- Passwords.
- Message sync status.
- Export and mailbox actions.

## 9. Deployment

The server should support long-running IMAP connections.

Good options:

- VPS.
- Render.
- Railway.
- Fly.io.

Less ideal:

- Pure serverless functions, because IMAP IDLE needs persistent connections.

## 10. Production Security

Minimum requirements:

- HTTPS.
- Rate limiting on alias/password lookup.
- Password hashing for client access passwords.
- Encrypted IMAP credentials.
- Server-side authorization.
- Audit logs for owner actions.
- No unmatched mailbox data sent to clients.

## Next Implementation Step

Add a backend API with:

- SQLite database.
- `imapflow` for IMAP.
- `mailparser` for email parsing.
- Encrypted credential storage.
- SSE or WebSocket live stream.
