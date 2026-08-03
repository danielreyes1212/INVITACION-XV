"use client";

import { Music2, Pause } from "lucide-react";
import { useRef, useState } from "react";

export default function MusicButton({ source }: { source: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio || missing) return;

    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
      }
    } catch {
      setMissing(true);
      setPlaying(false);
    }
  }

  return (
    <>
      <audio ref={audioRef} src={source} loop onError={() => setMissing(true)} />
      <button className="music-button" onClick={toggle} aria-label="Activar o pausar música" title={missing ? "Agrega public/music/cancion.mp3" : "Música"}>
        {playing ? <Pause size={18} /> : <Music2 size={18} />}
      </button>
    </>
  );
}
