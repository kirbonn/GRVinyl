import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const SongInfo = ({ title, artist }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.artist}>{artist}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  artist: {
    fontSize: 16,
    color: '#666',
  },
});
