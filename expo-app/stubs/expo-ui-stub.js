/**
 * Stub for `@expo/ui/jetpack-compose` (and its `/modifiers` subpath) on Android.
 *
 * `@expo/ui` is excluded from Android autolinking in package.json: its Jetpack Compose
 * dependencies would collide with Mihon's own Compose stack. expo-router still eagerly
 * imports its toolbar wrappers on Android, so Metro resolves those imports to this stub
 * instead (see metro.config.js). The router toolbar feature is not used by this app.
 *
 * Every named export resolves to a no-op function, which also works as a component
 * that renders nothing.
 */
const noop = () => null;

module.exports = new Proxy(
  {},
  {
    get: (_target, prop) => (prop === '__esModule' ? false : noop),
  }
);
