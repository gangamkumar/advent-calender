import { useRef, useState } from "react";
import { Music2, Play, Pause, Volume2 } from "lucide-react";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;

    audioRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 bg-[#123b2b] border border-yellow-400/30 rounded-2xl p-3 flex items-center gap-3 shadow-xl">

      <audio
        ref={audioRef}
        src="/music/christmas.mp3"
        loop
        onEnded={() => setPlaying(false)}
      />

      <Music2 className="text-yellow-400" size={22} />

      <button
        onClick={toggleMusic}
        className="bg-yellow-400 text-green-950 p-2 rounded-full"
        aria-label={playing ? "Pause music" : "Play music"}
      >
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>

      <button
        onClick={toggleMute}
        className="text-white p-2 hover:text-yellow-400"
        aria-label={muted ? "Unmute music" : "Mute music"}
      >
        <Volume2 size={20} />
      </button>

    </div>
  );
}

export default MusicPlayer;