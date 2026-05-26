import React, { useState, useEffect } from 'react';
import { StyleSheet, ActivityIndicator, StyleProp } from 'react-native';
import { DimensionValue } from 'react-native/Libraries/StyleSheet/StyleSheetTypes';
import FastImage, { FastImageProps, ImageStyle } from 'react-native-fast-image';

import { defaultImage } from '../../assets/images';
import { useTheme } from '../../shared/provider';

interface IRNFastImageProps extends Omit<FastImageProps, 'source'> {
  localSource?: number | string; // Allow for local image require or string
  uri?: string;
  style?: StyleProp<ImageStyle>;
  loadingColor?: string;
  height?: DimensionValue | undefined;
  width?: DimensionValue | undefined;
}

const RNFastImage = ({
  localSource = '',
  uri,
  style,
  loadingColor,
  height,
  width,
  ...rest
}: IRNFastImageProps) => {
  const { currentTheme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!uri) {
      setLoading(false);
      setError(false);
      return;
    }

    loadImage();
  }, [uri]);

  const loadImage = () => {
    try {
      FastImage.preload([
        {
          uri,
          cache: FastImage.cacheControl.immutable,
        },
      ]);
      setLoading(false);
      setError(false);
    } catch {
      setLoading(false);
      setError(true);
    }
  };

  return (
    <>
      <FastImage
        style={[styles.container, style]}
        source={
          localSource
            ? localSource
            : uri && !error
              ? {
                  uri: uri,
                  priority: FastImage.priority.high,
                  cache: FastImage.cacheControl.immutable,
                }
              : defaultImage
        }
        resizeMode={FastImage.resizeMode.cover}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => setError(true)}
        {...rest}
      />
      {loading && (
        <ActivityIndicator
          size="small"
          color={loadingColor || currentTheme.colors.primary}
          style={styles.loadingContainer}
        />
      )}
    </>
  );
};

export default RNFastImage;

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
