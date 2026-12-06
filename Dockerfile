# syntax=docker/dockerfile:1
# Oceania Fertilizers website: a standalone Next.js server on Node 24.
#
#   docker build --build-arg SITE_ENV=production \
#     --build-arg SITE_URL=https://www.oceaniafertilizers.com -t oceania-web .
#   docker run -p 3000:3000 --env-file .env.production oceania-web
#
# SITE_ENV and SITE_URL are baked into the build. Secrets (Google Sheet, SMTP,
# review credentials) are read at runtime from the env file, never baked.

FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM node:24-alpine AS build
WORKDIR /app
ARG SITE_ENV=production
ARG SITE_URL=https://www.oceaniafertilizers.com
ENV SITE_ENV=$SITE_ENV SITE_URL=$SITE_URL NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN mkdir -p public && npm run build

FROM node:24-alpine AS run
WORKDIR /app
ARG SITE_ENV=production
# The server refuses to start if its runtime SITE_ENV differs from the baked one.
ENV NODE_ENV=production SITE_ENV=$SITE_ENV NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /app/public ./public
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
