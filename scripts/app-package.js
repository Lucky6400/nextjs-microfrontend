const APP_DEPS = {
  "@module-federation/nextjs-mf": "8.8.66",
  "@repo/event-bus": "workspace:*",
  "@repo/storage": "workspace:*",
  "@repo/types": "workspace:*",
  "@repo/ui": "workspace:*",
  next: "14.2.13",
  react: "18.3.1",
  "react-dom": "18.3.1",
};

const APP_DEV_DEPS = {
  "@repo/design-tokens": "workspace:*",
  "@types/node": "^20.17.19",
  "@types/react": "^18.3.18",
  "@types/react-dom": "^18.3.5",
  "@typescript-eslint/eslint-plugin": "^8.24.0",
  "@typescript-eslint/parser": "^8.24.0",
  autoprefixer: "^10.4.20",
  "cross-env": "^7.0.3",
  eslint: "^8.57.1",
  "eslint-config-next": "14.2.13",
  postcss: "^8.5.1",
  tailwindcss: "^3.4.17",
  typescript: "^5.8.3",
  webpack: "5.105.3",
};

function createAppPackage(name, port) {
  return {
    name,
    version: "0.1.0",
    private: true,
    scripts: {
      dev: `cross-env NEXT_PRIVATE_LOCAL_WEBPACK=true next dev -p ${port}`,
      build: "cross-env NEXT_PRIVATE_LOCAL_WEBPACK=true next build",
      start: `next start -p ${port}`,
      lint: "next lint",
      typecheck: "tsc --noEmit",
    },
    dependencies: APP_DEPS,
    devDependencies: APP_DEV_DEPS,
  };
}

module.exports = { createAppPackage, APP_DEPS, APP_DEV_DEPS };
