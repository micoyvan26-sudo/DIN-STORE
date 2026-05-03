import { createContext, useContext, useEffect, useState } from "react";
import { collection, onSnapshot, doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { SiteConfig } from "../types";

interface SiteConfigContextType {
  config: Record<string, string>;
  loading: boolean;
  updateConfig: (key: string, value: string) => Promise<void>;
}

const SiteConfigContext = createContext<SiteConfigContextType | undefined>(undefined);

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<Record<string, string>>({
    siteName: "DIN STORE",
    heroHeadline: "REDEFINING DIGITAL CRAFT",
    heroSubtext: "An immersive 3D ecosystem for high-end boutique shopping. Where futuristic aesthetics meet premium physical goods.",
    accentColor: "#f97316", // orange-500
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "config"), (snapshot) => {
      const newConfig: Record<string, string> = { ...config };
      snapshot.forEach((doc) => {
        const data = doc.data();
        newConfig[data.key] = data.value;
      });
      setConfig(prev => ({ ...prev, ...newConfig }));
      setLoading(false);
    });
    return unsub;
  }, []);

  const updateConfig = async (key: string, value: string) => {
    await setDoc(doc(db, "config", key), {
      key,
      value,
      updatedAt: new Date().toISOString()
    });
  };

  return (
    <SiteConfigContext.Provider value={{ config, loading, updateConfig }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  const context = useContext(SiteConfigContext);
  if (context === undefined) {
    throw new Error("useSiteConfig must be used within a SiteConfigProvider");
  }
  return context;
}
