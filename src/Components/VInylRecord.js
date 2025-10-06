import React from 'react';
import { View, Image, StyleSheet, Animated } from 'react-native';

export const VinylRecord = ({ albumArt }) => {
  return (
    <View style={styles.vinylContainer}>
      <View style={styles.vinyl}>
        <View style={styles.label}>
          {albumArt && (
            <Image
              source={{ uri: albumArt }}
              style={styles.albumArt}
              resizeMode="cover"
            />
          )}
        </View>
      </View>
      <View style={styles.toneArm}>
        <View style={styles.toneArmBase} />
        <View style={styles.toneArmStick} />
        <View style={styles.cartridge} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  vinylContainer: {
    width: 350,
    height: 350,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  vinyl: {
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  label: {
    width: 150,
    height: 150,
    borderRadius: 75,
    overflow: 'hidden',
  },
  albumArt: {
    width: '100%',
    height: '100%',
  },
  toneArm: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 100,
    height: 100,
    transform: [{ rotate: '45deg' }],
  },
  toneArmBase: {
    position: 'absolute',
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#silver',
  },
  toneArmStick: {
    position: 'absolute',
    right: 10,
    width: 2,
    height: 80,
    backgroundColor: '#silver',
    transform: [{ rotate: '-45deg' }],
  },
  cartridge: {
    position: 'absolute',
    bottom: 0,
    right: -5,
    width: 10,
    height: 15,
    backgroundColor: '#silver',
  },
});
