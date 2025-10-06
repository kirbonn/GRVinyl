import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { VinylRecord } from './src/Components/VInylRecord';
import { PlayerControls } from './src/Components/Controls';
import { SongInfo } from './src/Components/SongInfo';
import { useAudioPlayer } from './src/hooks/AudioPlayer';
import { fetchCurrentSong } from './src/Services/Metadata';

export default function App() {
  const [currentSong, setCurrentSong] = useState({ title: "Loading...", artist: "" });
  const [albumArt, setAlbumArt] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { playStream, stopStream } = useAudioPlayer();

  useEffect(() => {
    const updateSongInfo = async () => {
      const { songInfo, albumArt: newAlbumArt } = await fetchCurrentSong();
      const [artist, title] = songInfo.split(' - ');
      setCurrentSong({ title, artist });
      setAlbumArt(newAlbumArt);
    };

    updateSongInfo();
    const interval = setInterval(updateSongInfo, 10000);
    return () => clearInterval(interval);
  }, []);

  const handlePlay = async () => {
    await playStream();
    setIsPlaying(true);
  };

  const handleStop = async () => {
    await stopStream();
    setIsPlaying(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <VinylRecord albumArt={albumArt} />
        <SongInfo 
          title={currentSong.title}
          artist={currentSong.artist}
        />
        <PlayerControls 
          isPlaying={isPlaying}
          onPlay={handlePlay}
          onStop={handleStop}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});