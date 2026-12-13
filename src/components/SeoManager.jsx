import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useI18n } from "../contexts/I18nContext";

const SITE_URL = "https://www.jcisidimansour.cc";
const PRIVATE_ROUTE_PATTERNS = [
  /^\/dashboard(?:\/|$)/,
  /^\/profile$/,
  /^\/calendar(?:\/|$)/,
  /^\/members(?:\/|$)/,
  /^\/tasks(?:\/|$)/,
  /^\/events$/,
  /^\/tasks-events$/,
  /^\/news$/,
  /^\/news\/(?:create|edit)(?:\/|$)/,
  /^\/publications(?:\/|$)/,
  /^\/documents(?:\/|$)/,
  /^\/admin(?:\/|$)/,
  /^\/president(?:\/|$)/,
];

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export default function SeoManager() {
  const { pathname } = useLocation();
  const { lang, t } = useI18n();

  useEffect(() => {
    const isHome = pathname === "/";
    const isAbout = pathname === "/about" || pathname === "/a-propos";
    const pageKey = isHome ? "home" : isAbout ? "about" : null;
    const isPrivate = PRIVATE_ROUTE_PATTERNS.some((pattern) => pattern.test(pathname));

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = pageKey ? t(`seo.${pageKey}.title`) : "JCI Sidi Mansour";
    if (pageKey) {
      setMeta("name", "description", t(`seo.${pageKey}.description`));
    } else {
      document.head.querySelector('meta[name="description"]')?.remove();
    }
    setMeta("name", "robots", isPrivate ? "noindex, nofollow" : "index, follow");

    if (pageKey) {
      const canonicalPath = isAbout ? "/about" : "/";
      const canonicalUrl = `${SITE_URL}${canonicalPath}`;
      setCanonical(canonicalUrl);
      setMeta("property", "og:title", t(`seo.${pageKey}.title`));
      setMeta("property", "og:description", t(`seo.${pageKey}.description`));
      setMeta("property", "og:locale", lang === "ar" ? "ar_TN" : lang === "en" ? "en_US" : "fr_TN");
      setMeta("property", "og:type", "website");
      setMeta("property", "og:url", canonicalUrl);
    } else {
      setCanonical(null);
      ["og:title", "og:description", "og:locale", "og:type", "og:url"].forEach((property) => {
        document.head.querySelector(`meta[property="${property}"]`)?.remove();
      });
    }
  }, [lang, pathname, t]);

  return null;
}
