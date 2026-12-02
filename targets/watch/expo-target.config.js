/** @type {import('@bacons/apple-targets/app.plugin').Config} */
module.exports = {
  type: 'watch',
  name: 'watch',
  displayName: require('../../src/config/appConfig.json').appName,
  bundleIdentifier: '.watchkitapp',
  icon: './icon.png',
  deploymentTarget: '10.0',
};
