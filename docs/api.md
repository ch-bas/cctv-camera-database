# Static JSON API

A read-only, static JSON API is hosted alongside the website at [`https://www.cctv-database.com`](https://www.cctv-database.com). It exposes every validated camera in the dataset as plain static JSON files — no API key, no authentication, and no rate limit.

- **License:** [CC0 1.0](../LICENSE) (public domain)
- **Authentication / rate limit:** None (served with `Access-Control-Allow-Origin: *` and `Cache-Control: max-age=3600`)
- **Updates:** Static API files are regenerated and published when a new release is deployed to the site. For the latest unreleased data between deployments, read [`data/cameras.json`](../data/cameras.json) directly from the repository.
- **Bulk offline downloads:** If you need the full dataset rather than selective lookups, download [`data/cameras.json`](../data/cameras.json), [`data/cameras.csv`](../data/cameras.csv), or the versioned `cameras.zip` archive from the [latest GitHub release](https://github.com/ch-bas/cctv-camera-database/releases/latest).

## Base URL and endpoints

| Endpoint | Returns |
|----------|---------|
| `GET https://www.cctv-database.com/api/brands.json` | Array of all brands (`brand`, `slug`, `count`) |
| `GET https://www.cctv-database.com/api/brands/{slug}.json` | Brand summary plus brief camera entries |
| `GET https://www.cctv-database.com/api/cameras/{id}.json` | Full specification object for a single camera |

---

### `GET /api/brands.json`

Returns an array of every brand in the database, ordered by camera count descending.

```bash
curl -s https://www.cctv-database.com/api/brands.json
```

Trimmed example response:

```json
[
  {
    "brand": "Hikvision",
    "slug": "hikvision",
    "count": 3946
  },
  {
    "brand": "Dahua",
    "slug": "dahua",
    "count": 2711
  },
  {
    "brand": "ACTi",
    "slug": "acti",
    "count": 887
  }
]
```

---

### `GET /api/brands/{slug}.json`

Returns metadata for a single brand along with a `cameras` array containing a brief summary object for each model.

```bash
curl -s https://www.cctv-database.com/api/brands/aqara.json
```

Trimmed example response:

```json
{
  "brand": "Aqara",
  "slug": "aqara",
  "count": 10,
  "cameras": [
    {
      "id": "aqara-camera-e1",
      "model": "Camera E1",
      "type": "ptz",
      "megapixels": 4,
      "resolution": "2K"
    },
    {
      "id": "aqara-camera-g100",
      "model": "Camera G100",
      "type": "box",
      "megapixels": 3,
      "resolution": "2K"
    }
  ]
}
```

---

### `GET /api/cameras/{id}.json`

Returns the complete camera record for `{id}`.

```bash
curl -s https://www.cctv-database.com/api/cameras/aqara-camera-e1.json
```

Trimmed example response:

```json
{
  "id": "aqara-camera-e1",
  "brand": "Aqara",
  "model": "Camera E1",
  "type": "ptz",
  "connectivity": ["wifi"],
  "power_source": ["usb"],
  "resolution": {
    "megapixels": 4,
    "max_width": 2304,
    "max_height": 1296,
    "label": "2K"
  },
  "lens": {
    "count": 1,
    "aperture": "f/2.0",
    "varifocal": false
  },
  "night_vision": {
    "type": "hybrid"
  },
  "storage": {
    "onboard": true,
    "max_microsd_gb": 512,
    "nvr_compatible": true,
    "cloud": true
  },
  "environment": ["indoor"],
  "sources": [
    "https://eu.aqara.com/en-eu/products/aqara-2k-indoor-security-camera-e1"
  ],
  "last_verified": "2026-07-28",
  "added": "2026-07-28"
}
```

---

## How brand slugs and camera IDs are formed

API identifiers map directly to the directory tree under [`cameras/`](../cameras/):

- **Brand `slug`:** Matches the lowercase, hyphenated brand folder name under `cameras/<slug>/` (for example, `cameras/hikvision/` -> `hikvision`, `cameras/i-pro/` -> `i-pro`, `cameras/inner-range/` -> `inner-range`).
- **Camera `id`:** Matches the `id` property inside each `cameras/<slug>/<file>.json` source file (`^[a-z0-9]+(-[a-z0-9]+)*$`). When the filename already begins with `<slug>-`, the `id` matches the filename stem directly (e.g. `cameras/360-vision/360-vision-affiniti-hd.json` -> `360-vision-affiniti-hd`); otherwise the `id` prefixes `<slug>-` ahead of the filename stem (e.g. `cameras/aqara/camera-e1.json` -> `aqara-camera-e1`).

Because file stems vary between prefixed and unprefixed across brands, read `id` from `/api/brands/{slug}.json` (or from `/api/brands.json` for `slug`) before requesting `/api/cameras/{id}.json`.

---

## Brief object vs. full camera record

| Endpoint | Camera payload | Fields included |
|----------|---------------|-----------------|
| `/api/brands/{slug}.json` | Brief summary object (`cameras[]`) | `id`, `model`, `type`, `megapixels` (`resolution.megapixels`), `resolution` (human-readable label from `resolution.label` when documented) |
| `/api/cameras/{id}.json` | Full record | All documented fields defined in [`schema/camera.schema.json`](../schema/camera.schema.json), including `brand`, `resolution` (`max_width`, `max_height`, `label`), `video`, `sensor`, `lens`, `night_vision`, `power`, `storage`, `audio`, `ptz`, `features`, `markets`, `ndaa_compliant`, `sources`, `last_verified`, plus derived fields such as `added` and `sensor_size_inch` |

Missing datasheet values are omitted from the full record rather than guessed, so consumers should treat optional fields as possibly absent.

---

## Fetch every camera of a brand

### JavaScript (Node.js 18+ or browser)

```js
const BASE = "https://www.cctv-database.com/api";

async function fetchBrandCameras(slug) {
  const brandRes = await fetch(`${BASE}/brands/${slug}.json`);
  if (!brandRes.ok) throw new Error(`HTTP ${brandRes.status}`);
  const brand = await brandRes.json();

  const cameras = await Promise.all(
    brand.cameras.map(async ({ id }) => {
      const res = await fetch(`${BASE}/cameras/${id}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${id}`);
      return res.json();
    })
  );

  return cameras;
}

fetchBrandCameras("aqara").then((cameras) => {
  console.log(`Fetched ${cameras.length} cameras; first: ${cameras[0].brand} ${cameras[0].model}`);
});
```

### Python (standard library)

```python
import json
import urllib.request

BASE = "https://www.cctv-database.com/api"
HEADERS = {"User-Agent": "cctv-database-example/1.0"}


def get_json(url: str) -> dict | list:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.load(resp)


def fetch_brand_cameras(slug: str) -> list[dict]:
    brand = get_json(f"{BASE}/brands/{slug}.json")
    return [get_json(f"{BASE}/cameras/{cam['id']}.json") for cam in brand["cameras"]]


if __name__ == "__main__":
    cameras = fetch_brand_cameras("aqara")
    print(f"Fetched {len(cameras)} cameras; first: {cameras[0]['brand']} {cameras[0]['model']}")
```

> Note: Set an explicit `User-Agent` header in scripts if your HTTP client uses a default library agent such as `Python-urllib`, which the CDN rejects with `HTTP 403`.
