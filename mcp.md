---
layout: default
title: Today's Stylepeek — MCP & API Documentation
---

# Today's Stylepeek — MCP & REST API Documentation

Official technical documentation for connecting AI assistants (Claude, Meta AI, Muse, Gemini, etc.) and external integrations to **Today's Stylepeek**.

- **Provider**: YL Company (와이엘컴퍼니)
- **Support & App Download**: [https://choisunfriend.github.io/stylepeek-support/](https://choisunfriend.github.io/stylepeek-support/)
- **Privacy Policy**: [https://choisunfriend.github.io/stylepeek-support/privacy.html](https://choisunfriend.github.io/stylepeek-support/privacy.html)
- **Support Email**: `choisunfriend@gmail.com`

---

## 1. MCP Server (Model Context Protocol)

- **Endpoint**: `https://tryon-marketplace-web.choisunfriend.workers.dev/api/agent/mcp`
- **Transport**: Streamable HTTP (`POST`, stateless JSON-RPC 2.0)
- **Supported Protocol Versions**: `2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05`
- **Authentication**:
  - **Public mode**: Allowed without key (rate-limited to 60 requests/min per IP).
  - **Partner mode**: `Authorization: Bearer spk_<token>` header. Invalid tokens return `401 Unauthorized`.

### Available Tools

#### 1) `search_outfits` *(Read)*
Search clothing sold in the Today's Stylepeek mall.

- **Annotations**: `readOnlyHint: true`, `idempotentHint: true`, `openWorldHint: false`
- **Parameters**:
  - `query` (string, optional): Keywords (e.g., `"linen shirt"`, `"셔츠"`, `"suit"`)
  - `gender` (string, optional): `"male"` | `"female"`
  - `limit` (integer, optional, `1–20`, default `10`)
- **Returns**: Item list with `product_id`, name, image, price, and app buy link.

#### 2) `search_hair_styles` *(Read)*
Search hairstyles offered by salons on the Today's Stylepeek salon map.

- **Annotations**: `readOnlyHint: true`, `idempotentHint: true`, `openWorldHint: false`
- **Parameters**:
  - `query` (string, optional): Style, salon name, or area (e.g., `"layered"`, `"레이어드"`, `"강남"`)
  - `gender` (string, optional): `"male"` | `"female"`
  - `near` (object, optional): `{ "lat": number, "lng": number, "radius_km": number (default 5, max 50) }`
  - `limit` (integer, optional, `1–20`, default `10`)
- **Returns**: Style list with `style_id`, image, price, salon details, and booking link.

#### 3) `create_tryon` *(Write — non-destructive)*
Create a 3D try-on job from picked outfits and hairstyles (up to 3 each).

- **Annotations**: `readOnlyHint: false`, `destructiveHint: false`, `idempotentHint: false`, `openWorldHint: false`
- **Parameters**:
  - `outfit_ids` (string[], optional, max 3)
  - `hair_style_ids` (string[], optional, max 3)
  - `customer_ref` (string, optional): Client-side reference ID (no personal data)
- **Returns**: Cards (image, price, buy/book link) and `preview_url` that opens the 3D try-on directly in the customer app.

#### 4) `get_tryon` *(Read)*
Retrieve an earlier try-on job created by the same client (retained for 7 days).

- **Annotations**: `readOnlyHint: true`, `idempotentHint: true`, `openWorldHint: false`
- **Parameters**:
  - `job_id` (string, required)

---

## 2. REST API Endpoints

**Base URL**: `https://tryon-marketplace-web.choisunfriend.workers.dev`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/salons?bbox=w,s,e,n&limit=300` | Public | List active salons within map bounding box (`west,south,east,north`). |
| `GET` | `/api/shops?bbox=w,s,e,n&limit=300` | Public | List active fashion stores within map bounding box. |
| `GET` | `/api/shops?product=<id>` | Public | List stores carrying a specific product ID. |
| `GET` | `/api/bookings` | `Bearer gy_…` | List authenticated customer's booking requests. |
| `POST` | `/api/bookings` | `Bearer gy_…` | Create a salon booking request (`salonId`, `styleId?`, `date`, `time`, `name`, `phone`, `note?`). |

---

## 3. Data Handling & Privacy

- Facial photos and 3D head models are processed **on-device** inside the mobile app and are not uploaded to external servers for try-on generation.
- For full details, see our [Privacy Policy](https://choisunfriend.github.io/stylepeek-support/privacy.html).
