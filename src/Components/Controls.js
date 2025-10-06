import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

export const PlayerControls = ({ isPlaying, onPlay, onStop }) => {
  return (
    <TouchableOpacity 
      style={styles.playButton} 
      onPress={isPlaying ? onStop : onPlay}
    >
      <Feather name={isPlaying ? "pause" : "play"} size={24} color="#666" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
});
