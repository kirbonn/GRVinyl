import { useState } from 'react';
import { Audio } from 'expo-av';
import { Alert } from 'react-native';

export const useAudioPlayer = () => {
  const [sound, setSound] = useState(null);

  const playStream = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
      }

      const { sound: newSound } = await Audio.Sound.createAsync({
        uri: "https://stream.gensokyoradio.net/3",
      });
      setSound(newSound);
      await newSound.playAsync();
    } catch (error) {
      Alert.alert("Error", "Could not play the stream.");
    }
  };

  const stopStream = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
      }
    } catch (error) {
      Alert.alert("Error", "Could not stop the stream.");
    }
  };

  return { playStream, stopStream };
};
