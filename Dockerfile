FROM node:24-bookworm-slim AS web
WORKDIR /build/web
COPY apps/web/package*.json ./
RUN npm ci --no-audit --no-fund
COPY apps/web/ ./
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM python:3.12-slim-bookworm
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1 NEXT_TELEMETRY_DISABLED=1 NODE_ENV=production
WORKDIR /app
COPY --from=web /usr/local/bin/node /usr/local/bin/node
COPY apps/api/requirements.txt /app/api/requirements.txt
RUN pip install --no-cache-dir -r /app/api/requirements.txt
COPY apps/api/ /app/api/
COPY --from=web --chown=10001:10001 /build/web/.next/standalone/ /app/web/
COPY --from=web --chown=10001:10001 /build/web/.next/static/ /app/web/.next/static/
COPY --from=web --chown=10001:10001 /build/web/public/ /app/web/public/
COPY scripts/run_service.py /app/run_service.py
USER 10001:10001
EXPOSE 8080
CMD ["python", "/app/run_service.py"]
