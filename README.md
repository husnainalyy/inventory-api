# Inventory API

Node.js and Express API that runs on port 3000.

| Method | Path | Result |
| --- | --- | --- |
| GET | `/health` | Shows that the app is running |
| GET | `/metrics` | Prometheus metrics from prom-client |
| POST | `/stock` | Takes `quantity` and `sold`, returns `remaining`. Invalid input returns 400 |

## Run

```bash
npm ci
npm test
docker build -t inventory-api .
docker run -d -p 3000:3000 inventory-api
```

## CI/CD

- `.github/workflows/ci.yml` tests every push to `main`, then builds the image. A failed test skips the build.
- `Jenkinsfile` installs, tests, builds and deploys the container on EC2.

## Monitoring

Run on the EC2 instance:

```bash
cd ansible
ansible-playbook -i inventory.ini monitoring.yml
```

This installs Prometheus and node_exporter as services, with an `AppDown` alert.
