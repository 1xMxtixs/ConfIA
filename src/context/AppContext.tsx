import React, { createContext, useContext, useEffect, useState } from "react";

// Alert interface
export interface AlertItem {
  id: string;
  type: "deepfake" | "verdict" | "tip";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

// History interface
export interface HistoryItem {
  id: string;
  title: string;
  source: string;
  status: "Safe" | "Caution";
}

// Saved Alert interface
export interface SavedAlertItem {
  id: string;
  title: string;
}

// Context state type
interface AppContextType {
  // Alerts state
  alerts: AlertItem[];
  unreadAlertsCount: number;
  markAllRead: () => void;

  // Settings state
  realTimeScanning: boolean;
  strictMode: boolean;
  toggleRealTimeScanning: () => void;
  toggleStrictMode: () => void;

  // Dynamic Score
  securityScore: number;

  // User info
  user: {
    name: string;
    email: string;
    avatar: any;
  };

  // History & Saved alerts
  history: HistoryItem[];
  savedAlerts: SavedAlertItem[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // 1. Alerts state (matching the screenshots exactly!)
  const [alerts, setAlerts] = useState<AlertItem[]>([
    {
      id: "1",
      type: "deepfake",
      title: "Nuevo deepfake detectado en tu historial",
      description:
        "Un video reciente con el que interactuaste ha sido marcado por nuestro motor de detección por manipulación sintética en la pista de audio.",
      timestamp: "Hace un momento",
      read: false,
    },
    {
      id: "2",
      type: "verdict",
      title: "Actualización de veredicto sobre un video visto",
      description:
        "El consenso de la comunidad cambió de 'Desconocido' a 'Probablemente generado por IA' basándose en características sintéticas de alta probabilidad.",
      timestamp: "Hace 2 horas",
      read: false,
    },
    {
      id: "3",
      type: "tip",
      title: "Consejo de seguridad: Cómo detectar audio de IA",
      description:
        "Aprende a identificar los 3 artefactos auditivos clave que delatan el habla sintetizada: falta de pausas naturales de respiración, timbre metálico y anomalías de fase.",
      timestamp: "Ayer",
      read: true,
    },
  ]);

  // 2. Settings state
  const [realTimeScanning, setRealTimeScanning] = useState(true);
  const [strictMode, setStrictMode] = useState(false);

  // 3. Dynamic Security Score calculation (interactive feature!)
  const [securityScore, setSecurityScore] = useState(85);

  useEffect(() => {
    // Dynamic score logic
    if (realTimeScanning && strictMode) {
      setSecurityScore(95); // High security
    } else if (realTimeScanning && !strictMode) {
      setSecurityScore(85); // Standard secure (as screenshot)
    } else if (!realTimeScanning && strictMode) {
      setSecurityScore(70); // Strict but passive
    } else {
      setSecurityScore(45); // Unsafe! Both scanning and blocking disabled.
    }
  }, [realTimeScanning, strictMode]);

  // 4. Static User Info
  const user = {
    name: "Alex Carter",
    email: "alex.carter@example.com",
    avatar: require("../../assets/images/tigre.png"), // Local tiger image asset
  };

  // 5. Recent History state (matching mockup)
  const history: HistoryItem[] = [
    {
      id: "h1",
      title: "Reseña Tecnológica Q3",
      source: "youtube.com",
      status: "Safe",
    },
    {
      id: "h2",
      title: "Origen Desconocido",
      source: "vimeo-host.net",
      status: "Caution",
    },
  ];

  // 6. Saved Alerts list (matching mockup)
  const savedAlerts: SavedAlertItem[] = [
    {
      id: "s1",
      title: "Deepfake Detectado: Discurso del CEO",
    },
    {
      id: "s2",
      title: "Audio Manipulado: Clip de Noticias",
    },
  ];

  // Interactions
  const markAllRead = () => {
    setAlerts((prevAlerts) =>
      prevAlerts.map((alert) => ({ ...alert, read: true })),
    );
  };

  const toggleRealTimeScanning = () => {
    setRealTimeScanning((prev) => !prev);
  };

  const toggleStrictMode = () => {
    setStrictMode((prev) => !prev);
  };

  // Derived state
  const unreadAlertsCount = alerts.filter((alert) => !alert.read).length;

  return (
    <AppContext.Provider
      value={{
        alerts,
        unreadAlertsCount,
        markAllRead,
        realTimeScanning,
        strictMode,
        toggleRealTimeScanning,
        toggleStrictMode,
        securityScore,
        user,
        history,
        savedAlerts,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
