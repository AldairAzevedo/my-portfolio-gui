# syntax=docker/dockerfile:1

FROM node:24-slim AS builder
WORKDIR /app
# Yarn comes from `packageManager`, in package.json.
RUN corepack enable
COPY package.json yarn.lock .yarnrc.yml ./
RUN yarn install --immutable
COPY . .
# Public address of the site, used in the pages created by the build.
ARG SITE_URL
ENV NODE_ENV=production STANDALONE=true SITE_URL=$SITE_URL
RUN yarn build

FROM node:24-slim AS runner
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3333
COPY --from=builder /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3333
# The other variables of .env.example are read at start, never copied here.
CMD ["node", "server.js"]
