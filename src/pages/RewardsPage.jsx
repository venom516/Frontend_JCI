import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { homeContentAPI } from "../api/axios";
import { useI18n } from "../contexts/I18nContext";
import { Card } from "../components/ui/card";
import { Skeleton } from "../components/ui/skeleton";
import { Award, ArrowLeft } from "lucide-react";

export default function RewardsPage() {
  const { t } = useI18n();
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    homeContentAPI.getRewards()
      .then((response) => setRewards(response.data?.data || []))
      .catch((requestError) => {
        console.error("Erreur chargement des récompenses:", requestError);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/70 to-white py-16 dark:from-gray-900 dark:to-gray-950 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-blue-900 dark:text-blue-200 md:text-5xl">{t("home.recent_rewards")}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-blue-600 dark:text-blue-300">{t("home.rewards_subtitle")}</p>
        </div>
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-white">
          <ArrowLeft className="h-4 w-4" />{t("home.back_home")}
        </Link>
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => <Skeleton key={item} className="h-64 rounded-2xl" />)}
          </div>
        ) : error ? (
          <p role="alert" className="rounded-xl bg-rose-50 px-4 py-8 text-center text-rose-700 dark:bg-rose-950/30 dark:text-rose-300">{t("home.content_load_error")}</p>
        ) : rewards.length === 0 ? (
          <Card className="p-12 text-center text-muted-foreground">{t("home.no_rewards")}</Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rewards.map((reward) => (
              <Card key={reward._id} className="rounded-2xl bg-white p-8 text-center shadow-lg ring-1 ring-blue-100 dark:bg-gray-800 dark:ring-gray-700">
                <Award className="mx-auto mb-5 h-14 w-14 text-blue-500 dark:text-blue-300" />
                <h2 className="text-xl font-bold text-blue-900 dark:text-blue-200">{reward.nom}</h2>
                <p className="mt-4 leading-relaxed text-blue-700 dark:text-blue-300">{reward.action}</p>
                <p className="mt-6 font-semibold text-surface-500 dark:text-gray-400">{reward.annee}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
