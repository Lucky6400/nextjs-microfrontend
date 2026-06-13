const MF_SHARED = {
  react: { singleton: true, requiredVersion: false },
  "react-dom": { singleton: true, requiredVersion: false },
};

function stripIncompatibleResolvePlugins(config) {
  if (config.resolve?.plugins) {
    config.resolve.plugins = config.resolve.plugins.filter(
      (plugin) => plugin?.constructor?.name !== "OptionalPeerDependencyResolverPlugin"
    );
  }
  return config;
}

function createRemoteConfig(name, exposes) {
  const { NextFederationPlugin } = require("@module-federation/nextjs-mf");

  return {
    reactStrictMode: true,
    images: {
      remotePatterns: [
        { protocol: "https", hostname: "images.unsplash.com" },
        { protocol: "https", hostname: "picsum.photos" },
      ],
    },
    transpilePackages: ["@repo/ui", "@repo/types", "@repo/storage", "@repo/event-bus"],
    webpack(config, options) {
      stripIncompatibleResolvePlugins(config);

      if (!options.isServer) {
        config.plugins.push(
          new NextFederationPlugin({
            name,
            filename: "static/chunks/remoteEntry.js",
            exposes,
            shared: MF_SHARED,
            extraOptions: {
              enableImageLoaderFix: true,
              enableUrlLoaderFix: true,
            },
          })
        );
      }

      return config;
    },
  };
}

module.exports = { createRemoteConfig, stripIncompatibleResolvePlugins, MF_SHARED };
