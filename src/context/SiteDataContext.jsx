import { createContext, useContext, useEffect, useState } from "react";
import { businesses as seedBusinesses, places as seedPlaces, articles as seedArticles } from "../data/content";
import { isConfigured, fetchTable } from "../lib/supabase";

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [data, setData] = useState({
    businesses: seedBusinesses,
    places: seedPlaces,
    articles: seedArticles,
  });

  useEffect(() => {
    if (!isConfigured) return;
    let active = true;
    Promise.all([
      fetchTable("businesses"),
      fetchTable("places"),
      fetchTable("articles"),
    ]).then(([businesses, places, articles]) => {
      if (!active) return;
      setData({
        businesses: businesses.length ? businesses : [],
        places: places.length ? places : [],
        articles: articles.length ? articles : [],
      });
    }).catch((error) => {
      console.warn("تعذر تحميل محتوى Supabase:", error.message);
    });
    return () => { active = false; };
  }, []);

  return <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  return useContext(SiteDataContext) || {
    businesses: seedBusinesses,
    places: seedPlaces,
    articles: seedArticles,
  };
}
