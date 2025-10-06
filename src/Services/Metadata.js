
export const fetchCurrentSong = async () => {
  try {
    const response = await fetch("https://gensokyoradio.net/api/station/playing/");
    const data = await response.json();

    if (data?.SONGINFO?.TITLE && data?.SONGINFO?.ARTIST) {
      return {
        songInfo: `${data.SONGINFO.ARTIST} - ${data.SONGINFO.TITLE}`,
        albumArt: data.MISC?.ALBUMART 
          ? `https://gensokyoradio.net/images/albums/500/${data.MISC.ALBUMART}`
          : null
      };
    }
    
    return { songInfo: "No song data available", albumArt: null };
  } catch (error) {
    console.error("Error fetching song metadata:", error);
    return { songInfo: "Error fetching song info", albumArt: null };
  }
};
