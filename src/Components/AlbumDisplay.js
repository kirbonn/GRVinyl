import React from 'react';
import { Image, StyleSheet } from 'react-native';

export const AlbumDisplay = ({ albumArt }) => {
  if (!albumArt) return null;
  
  return (
    <Image
      source={{ uri: albumArt }}
      style={styles.albumArt}
      resizeMode="cover"
    />
  );
};

const styles = StyleSheet.create({
  albumArt: {
    width: 300,
    height: 300,
    borderRadius: 10,
    marginBottom: 20,
  },
});
