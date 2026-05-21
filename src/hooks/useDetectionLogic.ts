import { useState, useEffect, useRef } from 'react';

export interface FeedVideo {
  id: string;
  title: string;
  description: string;
  author: string;
  views: string;
  verdict: 'AI-Generated' | 'Misleading' | 'Verified';
  detail: string;
  thumbnailUrl: string;
}

const mockFeed: FeedVideo[] = [
  {
    id: 'f1',
    title: 'Advertencia de Contenido',
    description: 'Este video puede contener deepfakes generados por IA. Nuestro análisis indica una alta probabilidad de manipulación sintética de medios en la pista de audio.',
    author: '@deepfake_hunter',
    views: '1.5M vistas',
    verdict: 'AI-Generated',
    detail: 'La pista de audio contiene anomalías en la distribución espectral entre 4kHz y 8kHz, típicas de los modelos de clonación de voz basados en difusión. La alineación temporal muestra discontinuidades de fase que indican segmentos cosidos.',
    thumbnailUrl: 'linear-gradient(135deg, #1e1e38 0%, #0d0d15 100%)', // Simulated video visual style
  },
  {
    id: 'f2',
    title: 'Audio Manipulado: Clip de Noticias',
    description: 'Alerta: La pista de audio de esta transmisión de noticias ha sido sintetizada. El diálogo crítico ha sido alterado para tergiversar al orador.',
    author: '@truthseeker',
    views: '890K vistas',
    verdict: 'Misleading',
    detail: 'Se encontraron artefactos de síntesis de voz. La huella biométrica del modelo de voz se desvía en un 42% de los discursos de referencia verificados de la figura pública. La respuesta al impulso de la sala es inconsistente con el entorno visual.',
    thumbnailUrl: 'linear-gradient(135deg, #2b1f1f 0%, #150d0d 100%)',
  },
  {
    id: 'f3',
    title: 'Anuncio de Política Tecnológica',
    description: 'Verificado Auténtico. El análisis completo confirma perfiles vocales consistentes y sin anomalías temporales, espaciales o espectrales.',
    author: '@techdaily',
    views: '3.4M vistas',
    verdict: 'Verified',
    detail: 'Cero signos de síntesis. Alta consistencia en los formantes vocales, relaciones estándar de ruido a armónicos y alineación completa con los vectores de seguimiento facial activo.',
    thumbnailUrl: 'linear-gradient(135deg, #182c25 0%, #08120e 100%)',
  },
];

export const useDetectionLogic = (realTimeScanningEnabled: boolean) => {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [showOverlay, setShowOverlay] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentVideo = mockFeed[activeVideoIndex];

  const startAnalysis = () => {
    // Clear any active timers
    if (timerRef.current) clearTimeout(timerRef.current);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);

    // If scanning is disabled, don't show analysis progress, just show overlay immediately (or not warning if verified)
    if (!realTimeScanningEnabled) {
      setIsScanning(false);
      setScanProgress(100);
      setShowOverlay(currentVideo.verdict !== 'Verified');
      return;
    }

    setIsScanning(true);
    setScanProgress(0);
    setShowOverlay(false);

    const totalDuration = 2000; // 2 seconds
    const intervalStep = 50; // Update every 50ms
    const totalSteps = totalDuration / intervalStep;
    let currentStep = 0;

    progressIntervalRef.current = setInterval(() => {
      currentStep++;
      const progress = Math.min((currentStep / totalSteps) * 100, 100);
      setScanProgress(progress);

      if (currentStep >= totalSteps) {
        if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      }
    }, intervalStep);

    timerRef.current = setTimeout(() => {
      setIsScanning(false);
      // Only show warnings (overlays) for AI-Generated and Misleading contents
      if (currentVideo.verdict !== 'Verified') {
        setShowOverlay(true);
      }
    }, totalDuration);
  };

  // Run scan when active video or scanning setting changes
  useEffect(() => {
    startAnalysis();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [activeVideoIndex, realTimeScanningEnabled]);

  const skipVideo = () => {
    // Advance to next video, loop around
    setActiveVideoIndex((prevIndex) => (prevIndex + 1) % mockFeed.length);
  };

  const dismissOverlay = () => {
    setShowOverlay(false);
  };

  return {
    currentVideo,
    isScanning,
    scanProgress,
    showOverlay,
    skipVideo,
    dismissOverlay,
    activeVideoIndex,
    restartAnalysis: startAnalysis,
  };
};
