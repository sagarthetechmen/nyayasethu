# Project Rules

- Keep user-facing feature access independent of payment and avoid reintroducing checkout UI unless requested, because NYAYASETU is currently required to be free.
- Keep dashboard and profile details in a shared `useUserProfile` hook, with profile photos in a private user-owned storage folder, so both pages stay consistent and photos remain private.
