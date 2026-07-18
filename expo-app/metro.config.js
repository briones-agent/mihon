const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// `@expo/ui` is excluded from Android autolinking (see package.json) because its Jetpack
// Compose dependencies would conflict with Mihon's Compose versions. expo-router eagerly
// imports these two modules on Android for its (unused here) toolbar feature, which would
// throw "Cannot find native module 'ExpoUI'" at bundle load. Point them at a no-op stub.
const STUBBED_MODULES = new Set(['@expo/ui/jetpack-compose', '@expo/ui/jetpack-compose/modifiers']);
const stubPath = require.resolve('./stubs/expo-ui-stub.js');

const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'android' && STUBBED_MODULES.has(moduleName)) {
    return { type: 'sourceFile', filePath: stubPath };
  }
  return defaultResolveRequest
    ? defaultResolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
