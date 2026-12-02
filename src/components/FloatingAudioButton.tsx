"use client";

import { Pause, Play } from "lucide-react";
import { useAudio } from "@/components/AudioProvider";

export const FloatingAudioButton = () => {
  const { isPlaying, toggle } = useAudio();

  return (
    <button type="button" onClick={toggle} aria-label={isPlaying ? "Pause soundtrack" : "Play soundtrack"} aria-pressed={isPlaying} className="soundtrack-button">
      {isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      <span>SOUND {isPlaying ? "ON" : "OFF"}</span>
    </button>
  );
};
