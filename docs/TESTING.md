# Testing & Verification Guide

Use the checklist below to verify code quality, database connectivity, authentication, interactive simulators, and responsive bilingual UI after local changes or deployment.

---

## 1. Typecheck, Lint & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## 2. API Health & Endpoint Smoke Tests

Replace `https://ip.abutalha.com.bd` with `http://localhost:3000` for local testing:

```bash
# Database & Redis healthcheck
curl -s https://ip.abutalha.com.bd/api/health

# Public route status checks
for path in "/" "/quest" "/labs" "/tools" "/challenges" "/leaderboard" "/login" "/register"; do
  echo -n "$path -> "
  curl -s -o /dev/null -w "%{http_code}\n" "https://ip.abutalha.com.bd$path"
done

# Live DNS lookup tool API
curl -s "https://ip.abutalha.com.bd/api/tools/lookup?type=dns&q=google.com"
```

---

## 3. UI & Functional Verification Checklist

1. **White Mode & Typography:**
   - Confirm bright white/slate surfaces render by default across all pages (`/`, `/quest`, `/labs`, `/tools`, `/challenges`).
   - Confirm Bengali copy renders cleanly using `Hind Siliguri`.
2. **Bilingual Switcher:**
   - Toggle between `বাংলা` and `English` in the navbar and confirm lesson explanations, navigation labels, and simulator UI labels update immediately.
3. **Level 00 (Zero Basics) & Skip Behavior:**
   - Open `/quest` and start Level 00 (`ZeroBasicsGame`).
   - Verify interactive switch (`0`/`1`), 4-bit nibble, and house address steps update live.
   - Verify learners who already know basics can skip Level 00 cleanly to Level 01.
4. **Interactive Simulators (`/labs`):**
   - Test `IPv4Inspector`, `SubnetSlicerGame`, `IPv6CompressGame`, and `IPv6PrefixSimulator` slider (`/1` to `/128`, verifying `/64` SLAAC, `/118` routed pool, `/127` P2P, and `/128` host route notes).
5. **Authentication & Admin CMS (`/login`, `/admin`):**
   - Test credentials login, invalid login handling, and role protection on `/admin`.
   - Test admin lesson search, level/status filtering, pagination, and creating/editing a bilingual lesson.
