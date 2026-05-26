const path = require('path');

const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */

const config = {
  resolver: {
    sourceExts: ['js', 'jsx', 'json', 'ts', 'tsx', 'cjs', 'svg', 'mp4'],
    extraNodeModules: {
      $components: path.resolve(__dirname, 'src/components'),
      $screens: path.resolve(__dirname, 'src/screens'),
      $zustand: path.resolve(__dirname, 'src/zustand'),
      $api: path.resolve(__dirname, 'src/shared/api'),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
