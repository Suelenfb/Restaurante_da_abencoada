import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Controla o vídeo de fundo do hero.
 *
 * - Respeita `prefers-reduced-motion`: com movimento reduzido, o vídeo não inicia sozinho.
 * - Mantém o vídeo mudo e inline, requisitos para o autoplay funcionar no Safari/iOS e Android.
 * - Expõe o estado e a ação de play/pause para o botão de controle.
 */
export function useBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [autoplayAllowed, setAutoplayAllowed] = useState(false);

  useEffect(() => {
    setIsHydrated(true);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    setAutoplayAllowed(true);

    const video = videoRef.current;
    if (!video) return;

    // O React não reflete `muted` como atributo no cliente, e o iOS exige o vídeo mudo para autoplay.
    video.muted = true;
    // Se o navegador bloquear o autoplay (ex.: economia de bateria), o botão de play continua disponível.
    video.play().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const videoProps = {
    ref: videoRef,
    autoPlay: autoplayAllowed,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "auto",
    onPlay: () => setIsPlaying(true),
    onPause: () => setIsPlaying(false),
  } as const;

  return { videoProps, isPlaying, isHydrated, toggle };
}
