FROM node:20-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

# pnpm is pinned by package.json's "packageManager" (the version that wrote
# pnpm-lock.yaml). The unpinned `npm install -g pnpm` pulled pnpm 11+, which
# turns the dependencies' unapproved build scripts into a hard error
# (ERR_PNPM_IGNORED_BUILDS): every deploy failed and the old image stayed up.
RUN npm install -g "$(node -p "require('./package.json').packageManager")"
RUN pnpm install --frozen-lockfile

COPY . .

# Next.js inlines NEXT_PUBLIC_* vars at build time, so they must be ARGs
ARG NEXT_PUBLIC_API_KEY
ARG NEXT_PUBLIC_AUTH_DOMAIN
ARG NEXT_PUBLIC_PROJECT_ID
ARG NEXT_PUBLIC_STORAGE_BUCKET
ARG NEXT_PUBLIC_MESSAGING_SENDER_ID
ARG NEXT_PUBLIC_APP_ID

RUN pnpm run build

EXPOSE ${PORT:-3000}

CMD ["sh", "-c", "pnpm run start"]
