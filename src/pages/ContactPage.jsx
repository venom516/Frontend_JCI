import React, { useState } from "react";
import toast from "react-hot-toast";
import { contactAPI } from "../api/axios";
import { useI18n } from "../contexts/I18nContext";
import { useSiteConfig } from "../contexts/SiteConfigContext";
import jci from "../config/jci";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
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

const ContactPage = () => {
  const { t } = useI18n();
  const { config: siteConfig } = useSiteConfig();
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [envoye, setEnvoye] = useState(false);
  const [loading, setLoading] = useState(false);
  const contactEmail = siteConfig.contactEmail || "contact@mail.jcisidimansour.cc";
  const contactPhone = siteConfig.contactPhone || jci.telephone;
  const website = siteConfig.siteWeb || "www.jcisidimansour.cc";
  const websiteUrl = /^https?:\/\//i.test(website) ? website : `https://${website}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactAPI.submit(form);
      setEnvoye(true);
      setForm({ nom: "", email: "", message: "" });
      setTimeout(() => setEnvoye(false), 5000);
    } catch (error) {
      toast.error(error.response?.data?.message || t('contact.erreur'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="page-container">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-0 overflow-hidden animate-fade-in-up shadow-soft-lg">
            <div className="bg-gradient-to-r from-primary-600 to-primary-800 p-8 md:p-12">
              <h1 className="font-sans font-bold text-white text-3xl md:text-4xl">{t("contact.contactez_nous")}</h1>
              <p className="text-white/80 font-sans mt-2 max-w-xl">{t("contact.description")}</p>
            </div>

            <div className="p-6 md:p-8 bg-white dark:bg-gray-800 rounded-b-2xl">
              {envoye && (
                <div className="p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 rounded-2xl mb-6 flex items-center gap-3 font-sans">
                  <svg className="w-5 h-5 text-green-500 dark:text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{t("contact.succes_message")}</span>
                </div>
              )}

              <div className="grid md:grid-cols-5 gap-8">
                <div className="md:col-span-3">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label className="font-sans mb-1">{t("contact.nom_complet")}</Label>
                      <Input
                        type="text"
                        className="font-sans"
                        value={form.nom}
                        onChange={(e) => setForm({ ...form, nom: e.target.value })}
                        placeholder={t("contact.nom_placeholder")}
                        required
                      />
                    </div>
                    <div>
                      <Label className="font-sans mb-1">{t("contact.email_label")}</Label>
                      <Input
                        type="email"
                        className="font-sans"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder={t("contact.email_placeholder")}
                        required
                      />
                    </div>
                    <div>
                      <Label className="font-sans mb-1">{t("contact.message_label")}</Label>
                      <Textarea
                        rows="5"
                        className="font-sans resize-none"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={t("contact.message_placeholder")}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full font-sans"
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          {t('contact.envoi')}
                        </span>
                      ) : t('contact.envoyer_message')}
                    </Button>
                  </form>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">{t("contact.email_info")}</p>
                        <a href={`mailto:${contactEmail}`} className="text-foreground hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm font-sans">{contactEmail}</a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <Phone className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">{t("contact.telephone_info")}</p>
                        <a href={`tel:${contactPhone.replace(/[^\d+]/g, "")}`} className="text-foreground hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm font-sans">{contactPhone}</a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">{t("contact.adresse_info")}</p>
                        <span className="text-foreground text-sm font-sans">{siteConfig.adresse || "Sidi Mansour, Sfax"}</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">{t("home.site_web")}</p>
                        <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm font-sans">{website}</a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <IconFacebook className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">{t("contact.facebook_info")}</p>
                        <a href={jci.facebook} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm font-sans">{jci.facebook_nom}</a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <IconInstagram className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">{t("contact.instagram_info")}</p>
                        <a href={jci.instagram} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm font-sans">{jci.instagram_nom}</a>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                        <IconLinkedin className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider font-sans">{t("contact.linkedin_info")}</p>
                        <a href={jci.linkedin} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm font-sans">{jci.linkedin_nom}</a>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
