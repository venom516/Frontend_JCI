import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { siteConfigAPI } from "../api/axios";

const SiteConfigContext = createContext();

const DEFAULT_CONFIG = {
  slogan: "One Team, One Impact",
  groupPhoto: "",
  contactPhone: "",
  presidentTelephone: "",
  contactEmail: "contact@mail.jcisidimansour.cc",
  adresse: "Sidi Mansour, Sfax",
  siteWeb: "www.jcisidimansour.cc",
};

export const useSiteConfig = () => useContext(SiteConfigContext);

export const SiteConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await siteConfigAPI.get();
      setConfig({ ...DEFAULT_CONFIG, ...res.data.data });
    } catch {
      setConfig(DEFAULT_CONFIG);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return (
    <SiteConfigContext.Provider value={{ config, loading, refresh }}>
      {children}
    </SiteConfigContext.Provider>
  );
};
