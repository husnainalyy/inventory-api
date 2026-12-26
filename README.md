# Inventory API

Node.js and Express API that runs on port 3000.

| Method | Path | Result |
| --- | --- | --- |
| GET | `/health` | Shows that the app is running |
| POST | `/stock` | Takes `quantity` and `sold`, returns `remaining`. Invalid input returns 400 |

## Run

```bash
npm ci
npm test
docker build -t inventory-api .
docker run -d -p 3000:3000 inventory-api
```
