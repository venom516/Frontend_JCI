import { useEffect, useState } from "react";
import { useI18n } from "../contexts/I18nContext";
import { homeContentAPI } from "../api/axios";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Skeleton } from "../components/ui/skeleton";
import { Award, Handshake, Pencil, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { resolveImage } from "../utils/image";

const EMPTY_REWARD = { nom: "", action: "", annee: String(new Date().getFullYear()) };

export default function HomeContentManagement() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState("rewards");
  const [rewards, setRewards] = useState([]);
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingReward, setEditingReward] = useState(null);
  const [rewardForm, setRewardForm] = useState(EMPTY_REWARD);
  const [editingPartner, setEditingPartner] = useState(null);
  const [partnerName, setPartnerName] = useState("");
  const [partnerLogo, setPartnerLogo] = useState(null);
  const [partnerPreview, setPartnerPreview] = useState("");

  useEffect(() => {
    if (!partnerPreview.startsWith("blob:")) return undefined;
    return () => URL.revokeObjectURL(partnerPreview);
  }, [partnerPreview]);

  const loadContent = async () => {
    setLoading(true);
    try {
      const [rewardsResponse, partnersResponse] = await Promise.all([
        homeContentAPI.getRewards(),
        homeContentAPI.getPartners(),
      ]);
      setRewards(rewardsResponse.data?.data || []);
      setPartners(partnersResponse.data?.data || []);
    } catch (error) {
      console.error("Erreur chargement du contenu de la page d'accueil:", error);
      toast.error(error.response?.data?.message || t("home.content_load_error"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContent();
  }, []);

  const resetRewardForm = () => {
    setEditingReward(null);
    setRewardForm(EMPTY_REWARD);
  };

  const resetPartnerForm = () => {
    setEditingPartner(null);
    setPartnerName("");
    setPartnerLogo(null);
    setPartnerPreview("");
  };

  const handlePartnerLogoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPartnerLogo(file);
    setPartnerPreview(URL.createObjectURL(file));
    event.target.value = "";
  };

  const submitReward = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = { ...rewardForm, annee: Number(rewardForm.annee) };
      if (editingReward) {
        await homeContentAPI.updateReward(editingReward._id, payload);
      } else {
        await homeContentAPI.createReward(payload);
      }
      toast.success(t("home.content_saved"));
      resetRewardForm();
      await loadContent();
    } catch (error) {
      toast.error(error.response?.data?.message || t("home.content_save_error"));
    } finally {
      setSaving(false);
    }
  };

  const submitPartner = async (event) => {
    event.preventDefault();
    if (!editingPartner && !partnerLogo) {
      toast.error(t("home.partner_logo_required"));
      return;
    }

    setSaving(true);
    try {
      const payload = new FormData();
      payload.append("nom", partnerName);
      if (partnerLogo) payload.append("logo", partnerLogo);
      if (editingPartner) {
        await homeContentAPI.updatePartner(editingPartner._id, payload);
      } else {
        await homeContentAPI.createPartner(payload);
      }
      toast.success(t("home.content_saved"));
      resetPartnerForm();
      await loadContent();
    } catch (error) {
      toast.error(error.response?.data?.message || t("home.content_save_error"));
    } finally {
      setSaving(false);
    }
  };

  const editReward = (reward) => {
    setEditingReward(reward);
    setRewardForm({ nom: reward.nom, action: reward.action, annee: String(reward.annee) });
  };

  const editPartner = (partner) => {
    setEditingPartner(partner);
    setPartnerName(partner.nom);
    setPartnerPreview(resolveImage(partner.logo));
    setPartnerLogo(null);
  };

  const deleteReward = async (reward) => {
    if (!window.confirm(t("home.confirm_delete_reward"))) return;
    try {
      await homeContentAPI.deleteReward(reward._id);
      setRewards((current) => current.filter((item) => item._id !== reward._id));
      toast.success(t("home.content_deleted"));
    } catch (error) {
      toast.error(error.response?.data?.message || t("home.content_delete_error"));
    }
  };

  const deletePartner = async (partner) => {
    if (!window.confirm(t("home.confirm_delete_partner"))) return;
    try {
      await homeContentAPI.deletePartner(partner._id);
      setPartners((current) => current.filter((item) => item._id !== partner._id));
      toast.success(t("home.content_deleted"));
    } catch (error) {
      toast.error(error.response?.data?.message || t("home.content_delete_error"));
    }
  };

  if (loading) {
    return <div className="space-y-4 p-4"><Skeleton className="h-16 w-full" /><Skeleton className="h-80 w-full" /></div>;
  }

  return (
    <div className="mx-auto min-w-0 max-w-5xl space-y-6 px-3 pb-4 pt-6 sm:px-4 md:px-6 md:pt-8">
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">{t("home.manage_content")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("home.manage_content_subtitle")}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant={activeTab === "rewards" ? "default" : "outline"} onClick={() => setActiveTab("rewards")}>
          <Award className="me-2 h-4 w-4" />{t("home.recent_rewards")}
        </Button>
        <Button variant={activeTab === "partners" ? "default" : "outline"} onClick={() => setActiveTab("partners")}>
          <Handshake className="me-2 h-4 w-4" />{t("home.partners_title")}
        </Button>
      </div>

      {activeTab === "rewards" ? (
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <Card>
            <CardHeader>
              <CardTitle>{editingReward ? t("home.edit_reward") : t("home.add_reward")}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={submitReward} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reward-name">{t("home.reward_name")}</Label>
                  <Input id="reward-name" className="w-full min-w-0 max-w-full" value={rewardForm.nom} maxLength={160} required onChange={(event) => setRewardForm({ ...rewardForm, nom: event.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reward-action">{t("home.reward_action")}</Label>
                  <Textarea id="reward-action" value={rewardForm.action} maxLength={1000} onChange={(event) => setRewardForm({ ...rewardForm, action: event.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reward-year">{t("home.reward_year")}</Label>
                  <Input id="reward-year" className="w-full min-w-0 max-w-full" type="number" min="1900" max={new Date().getFullYear()} value={rewardForm.annee} required onChange={(event) => setRewardForm({ ...rewardForm, annee: event.target.value })} />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" disabled={saving}><Plus className="me-2 h-4 w-4" />{saving ? t("site_config.saving") : t("home.save_content")}</Button>
                  {editingReward && <Button type="button" variant="outline" onClick={resetRewardForm}>{t("common.annuler")}</Button>}
                </div>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-3">
            {rewards.length === 0 ? <Card className="p-8 text-center text-muted-foreground">{t("home.no_rewards")}</Card> : rewards.map((reward) => (
              <Card key={reward._id}>
                <CardContent className="flex min-w-0 flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:gap-4">
                  <div className="min-w-0">
                    <h2 className="font-semibold">{reward.nom} <span className="text-sm text-muted-foreground">({reward.annee})</span></h2>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{reward.action}</p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button size="icon" variant="ghost" aria-label={t("home.edit_reward")} onClick={() => editReward(reward)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" aria-label={t("common.supprimer")} onClick={() => deleteReward(reward)}><Trash2 className="h-4 w-4 text-rose-500" /></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <Card>
            <CardHeader>
              <CardTitle>{editingPartner ? t("home.edit_partner") : t("home.add_partner")}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={submitPartner} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="partner-name">{t("home.partner_name")}</Label>
                  <Input id="partner-name" className="w-full min-w-0 max-w-full" value={partnerName} maxLength={160} required onChange={(event) => setPartnerName(event.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="partner-logo">{t("home.partner_logo")}</Label>
                  <Input id="partner-logo" className="w-full min-w-0 max-w-full" type="file" accept="image/*" onChange={handlePartnerLogoChange} />
                </div>
                {partnerPreview && <img src={partnerPreview} alt={partnerName} className="w-full rounded-xl bg-surface-50 object-contain p-3" />}
                <div className="flex gap-2">
                  <Button type="submit" disabled={saving || (!editingPartner && !partnerLogo)}><Plus className="me-2 h-4 w-4" />{saving ? t("site_config.saving") : t("home.save_content")}</Button>
                  {editingPartner && <Button type="button" variant="outline" onClick={resetPartnerForm}>{t("common.annuler")}</Button>}
                </div>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-3">
            {partners.length === 0 ? <Card className="p-8 text-center text-muted-foreground">{t("home.no_partners")}</Card> : partners.map((partner) => (
              <Card key={partner._id}>
                <CardContent className="flex min-w-0 items-center justify-between gap-2 p-4 sm:gap-4">
                  <div className="flex min-w-0 items-center gap-4">
                    <img src={resolveImage(partner.logo)} alt={partner.nom} className="h-14 w-20 shrink-0 rounded-lg bg-surface-50 object-contain p-2" />
                    <span className="truncate font-medium">{partner.nom}</span>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button size="icon" variant="ghost" aria-label={t("home.edit_partner")} onClick={() => editPartner(partner)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" aria-label={t("common.supprimer")} onClick={() => deletePartner(partner)}><Trash2 className="h-4 w-4 text-rose-500" /></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
