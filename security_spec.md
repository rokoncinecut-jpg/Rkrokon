# Security Specification — Rokon CineCut Portfolio CMS

## 1. Data Invariants
1. Portfolio content (`siteConfig`, `processCards`, `organizations`, `scripts`, `portfolioVideos`, `galleryItems`, `services`) is publicly readable so visitors can browse the portfolio without logging in.
2. Only a verified administrator (`request.auth != null && request.auth.token.email_verified == true` AND either `email == 'rokoncinecut@gmail.com'` or an existing `/admins/{uid}` document) may create, update, or delete any document.
3. Every write must include `updatedBy == request.auth.uid` and `updatedAt == request.time` (server timestamp).
4. All image and video URLs must either be empty, start with `http://` or `https://`, or be a safe local asset path `/src/assets/` (blocking `javascript:` and `data:` schemes).
5. All document IDs must match `^[a-zA-Z0-9_\-]+$` and be <= 128 characters.
6. All strings and arrays are strictly size-bounded.
7. `/admins/{uid}` cannot be created, updated, or deleted from client SDKs by non-admins.

## 2. The "Dirty Dozen" Attack Payloads (All MUST Return PERMISSION_DENIED)
1. Unauthenticated write to `/siteConfig/profile`.
2. Authenticated non-admin user updating `/processCards/card-1`.
3. Spoofed admin email (`email == 'rokoncinecut@gmail.com'`, `email_verified == false`) attempting write.
4. Shadow field injection (`extraField: true`) on `/services/svc-1`.
5. XSS URL scheme (`image: 'javascript:alert(1)'`) on `/galleryItems/cine-1`.
6. Oversized title (5000 chars) on `/scripts/script-1`.
7. Client-forged `updatedAt` timestamp not equal to `request.time`.
8. Identity spoofing (`updatedBy` set to another UID).
9. Invalid document ID (`../admin` or 200-char string) on `/portfolioVideos/{id}`.
10. Non-admin reading `/admins/{otherUid}` or self-registering `/admins/{myUid}`.
11. Unbounded bullets array (50 items) on `/processCards/card-1`.
12. Invalid enum value (`section: 'hacked'`) on `/portfolioVideos/vid-1`.
