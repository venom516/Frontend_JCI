import React from "react";
import { useI18n } from "../contexts/I18nContext";
import { useSiteConfig } from "../contexts/SiteConfigContext";
import jci from "../config/jci";
import { Mail, Phone, MapPin, Sparkles, Eye, Globe } from "lucide-react";
const API_URL = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5001";

const IconFacebook = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const IconInstagram = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const IconLinkedin = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const IconYoutube = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
  </svg>
);

const AboutPage = () => {
  const { t } = useI18n();
  const { config: siteConfig } = useSiteConfig();
  const contactEmail = siteConfig.contactEmail || "contact@mail.jcisidimansour.cc";
  const contactPhone = siteConfig.contactPhone || jci.telephone;
  const website = siteConfig.siteWeb || "www.jcisidimansour.cc";
  const websiteUrl = /^https?:\/\//i.test(website) ? website : `https://${website}`;
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="page-container">
        <div className="max-w-4xl mx-auto">
          {siteConfig.groupPhoto && (
            <div className="mb-8 rounded-2xl overflow-hidden shadow-soft-lg animate-fade-in-up">
              <img src={siteConfig.groupPhoto.startsWith('http') ? siteConfig.groupPhoto : API_URL + siteConfig.groupPhoto} alt={t("alt.group_photo")} className="w-full object-cover max-h-96" />
            </div>
          )}
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-0 overflow-hidden animate-fade-in-up shadow-soft-lg">
            <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 p-8 md:p-12 text-white text-center font-sans">
              <h1 className="font-sans text-4xl md:text-5xl font-bold tracking-tight text-white">{t("about.page_h1")}</h1>
              <p className="text-xl font-light text-white mt-2 font-sans">{siteConfig.slogan || jci.slogan}</p>
            </div>

            <div className="p-6 md:p-8 text-white font-sans">
              <div className="space-y-6">
                <div className="space-y-4">
                  <p className="text-lg leading-relaxed text-white/90 font-sans">{t("about.description")}</p>
                  <p className="text-lg leading-relaxed text-white/90 font-sans">{t("about.intro_two")}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="p-6 bg-white/10 backdrop-blur-sm border-l-4 border-white/30 rounded-2xl font-sans">
                    <h2 className="font-sans font-semibold text-white text-lg flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-white/90 flex-shrink-0" />
                      {t("about.impact_title")}
                    </h2>
                    <p className="mt-2 text-white/80 font-sans">{t("about.impact_text")}</p>
                  </div>

                  <div className="p-6 bg-white/10 backdrop-blur-sm border-l-4 border-white/30 rounded-2xl font-sans">
                    <h2 className="font-sans font-semibold text-white text-lg flex items-center gap-2">
                      <Eye className="w-5 h-5 text-white/90 flex-shrink-0" />
                      {t("about.governance_title")}
                    </h2>
                    <p className="mt-2 text-white/80 font-sans">{t("about.governance_text")}</p>
                  </div>
                </div>

                <div className=" font-sans">
                  <div className="md:flex sm:flow-row mt-6 m-2 gap-3 place-content-center">
                    <div className="flex items-start gap-2 mb-2">
                      <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-white/80" />
                      <a href={`mailto:${contactEmail}`} className="break-all text-white/90 transition-colors hover:text-white">{contactEmail}</a>
                    </div>
                    <div className="flex items-start gap-2 mb-2">
                      <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-white/80" />
                      <a href={`tel:${contactPhone.replace(/[^\d+]/g, "")}`} className="text-white/90 transition-colors hover:text-white">{contactPhone}</a>
                    </div>
                    <div className="flex items-start gap-2 mb-2">
                      <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-white/80" />
                      <span className="text-white/90">{siteConfig.adresse || "Sidi Mansour, Sfax"}</span>
                    </div>
                    <div className="flex items-start gap-2 mb-2">
                      <Globe className="mt-0.5 h-5 w-5 flex-shrink-0 text-white/80" />
                      <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="break-all text-white/90 transition-colors hover:text-white">{website}</a>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-8 mt-4">
                    <a href={jci.facebook} target="_blank" rel="noopener noreferrer" aria-label={t("contact.facebook_info")} className="text-white/80 transition-colors hover:text-white">
                      <IconFacebook className="h-7 w-7" />
                    </a>
                    <a href={jci.instagram} target="_blank" rel="noopener noreferrer" aria-label={t("contact.instagram_info")} className="text-white/80 transition-colors hover:text-white">
                      <IconInstagram className="h-7 w-7" />
                    </a>
                    <a href={jci.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t("contact.linkedin_info")} className="text-white/80 transition-colors hover:text-white">
                      <IconLinkedin className="h-7 w-7" />
                    </a>
                    <a href={jci.youtube} target="_blank" rel="noopener noreferrer" aria-label={jci.youtube_nom} className="text-white/80 transition-colors hover:text-white">
                      <IconYoutube className="h-7 w-7" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
