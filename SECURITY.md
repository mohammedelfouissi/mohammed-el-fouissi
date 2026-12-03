# Security Considerations

This is a static, public portfolio. It has no authentication, cookies, database or server-side session. The main security work is therefore reducing browser-side risk and deploying with defensive headers.

## What is implemented

### Rendering and input handling

- React escapes rendered text by default; the codebase does not use `dangerouslySetInnerHTML`.
- The contact form validates required fields, email format and length limits before submission.
- `src/utils/security.ts` strips HTML tags and escapes markup characters from submitted text.
- External links use `rel="noopener noreferrer"`.
- The contact request is aborted after 15 seconds and reports errors instead of a false success.

Client-side validation and sanitization are usability measures, not a security boundary. The form endpoint must validate, rate-limit and store or forward submissions safely.

### Client-side rate limiting

`RateLimiter` in `src/sections/ContactSection.tsx` limits a single browser session to three attempts per minute. It is trivially bypassed and must not be relied on to protect the endpoint.

### Contact-form behavior

- With `VITE_CONTACT_FORM_ENDPOINT` set, the form POSTs JSON to that endpoint.
- In development without an endpoint, it simulates success.
- In production without an endpoint, it reports that the form is unavailable and offers a `mailto:` fallback.

### Security headers

`vercel.json` and `public/_headers` contain the same policy:

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https:; manifest-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; upgrade-insecure-requests
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

Notes:

- `script-src 'self'` means no inline scripts. The theme bootstrap lives in `public/theme-init.js`.
- `style-src 'unsafe-inline'` is required because theme colors are applied through React inline style objects. There are no inline script allowances.
- `connect-src https:` allows the optional contact endpoint to be hosted elsewhere. Replace it with the exact endpoint origin when known.
- `frame-ancestors 'none'` and `X-Frame-Options: DENY` prevent framing.
- HSTS should only be enabled once the domain is permanently HTTPS-only.

`public/_redirects` adds the SPA fallback for Netlify and Cloudflare Pages. Vercel uses `rewrites` in `vercel.json`.

## Threat model and limits

| Concern | Status |
| --- | --- |
| Stored XSS from portfolio content | No user-generated content is rendered; translations are bundled and trusted. |
| XSS through contact fields | React escapes rendering, but values are sent to an external endpoint. The endpoint must treat them as untrusted text. |
| CSRF | No cookie-based authentication exists, so classic CSRF is not applicable. Add CSRF protection if authenticated actions are introduced. |
| Form spam/abuse | Only a bypassable client-side limiter exists. Add server-side rate limiting, a challenge/CAPTCHA and origin checks. |
| Secrets in the bundle | Only `VITE_*` values are exposed. Never put API secrets in a `VITE_*` variable. |
| Dependency compromise | `npm ci`, the committed lockfile, Dependabot/audit reviews and CI checks reduce but do not eliminate risk. |

## Endpoint requirements

If you connect the contact form to a backend:

1. Enforce HTTPS and restrict CORS to the production origin.
2. Validate and length-limit every field again on the server.
3. Rate-limit by IP and by destination mailbox; add bot protection.
4. Store values as data, never interpolate them into HTML or shell commands.
5. Use parameterized queries for any database writes.
6. Sanitize email headers to prevent header injection.
7. Log failures without logging full message contents or personal data.
8. Return a generic error to clients and keep details in server logs.

## Deployment checklist

- [ ] `npm audit` reviewed; no unexplained critical/high findings.
- [ ] `npm ci` used in CI and production builds.
- [ ] HTTPS enforced; HSTS enabled only for the final domain.
- [ ] Headers verified on the deployed origin, not just in the repository.
- [ ] CSP tested against the production bundle; no console CSP violations.
- [ ] `VITE_CONTACT_FORM_ENDPOINT` configured, or the unavailable state verified.
- [ ] Server-side validation and rate limiting tested.
- [ ] No secrets in `.env`, source or build output.
- [ ] `robots.txt`, `sitemap.xml` and canonical URLs use the final domain.
- [ ] Error tracking configured if desired; no sensitive payloads sent to it.

## Dependency checks

```bash
npm audit
npm outdated
npm ci
```

Review and test upgrades rather than applying `npm audit fix --force` blindly.

## Reporting

For a security issue in this portfolio, contact <elfouissimohammed@gmail.com> rather than opening a public issue with exploit details.

## References

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [MDN Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [npm security best practices](https://docs.npmjs.com/security-best-practices)
