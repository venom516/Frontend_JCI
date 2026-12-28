import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Eye } from "lucide-react";
import toast from "react-hot-toast";
import { membreAPI } from "../api/axios";
import { useI18n } from "../contexts/I18nContext";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Skeleton } from "../components/ui/skeleton";

const ROLE_POST_EMAILS = {
  President: "president@jcisidimansour.cc",
  VPPRE: "vppre@jcisidimansour.cc",
  VPFD: "vpfd@jcisidimansour.cc",
  SecretaireGeneral: "sg@jcisidimansour.cc",
  Tresorie: "tresorier@jcisidimansour.cc"
};

export default function MemberProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, formatDate, translateMemberRole, translateMemberStatus } = useI18n();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      setLoading(true);
      try {
        const response = await membreAPI.getById(id);
        setMember(response.data?.data || response.data?.membre || null);
      } catch (error) {
        toast.error(error.response?.data?.message || t("members.erreur_chargement"));
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id, t]);

  const value = (field) => field || t("common.non_renseigne");
  const externalUrl = (url) => {
    if (!url) return null;
    return /^https?:\/\//i.test(url) ? url : `https://${url}`;
  };
  const renderFieldValue = (label, fieldValue) => {
    if (!fieldValue) return value(fieldValue);

    if (label === t("members.email") || label === t("members.email_poste")) {
      return (
        <a className="text-primary underline underline-offset-2 hover:text-primary/80" href={`mailto:${fieldValue}`}>
          {fieldValue}
        </a>
      );
    }

    if (label === t("register.facebook") || label === t("register.linkedin")) {
      return (
        <a
          className="text-primary underline underline-offset-2 hover:text-primary/80"
          href={externalUrl(fieldValue)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {fieldValue}
        </a>
      );
    }

    return value(fieldValue);
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!member) {
    return (
      <div className="max-w-5xl mx-auto">
        <Button variant="outline" onClick={() => navigate("/members")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("common.retour")}
        </Button>
      </div>
    );
  }

  const fields = [
    [t("members.nom"), member.nom],
    [t("members.prenom"), member.prenom],
    [t("members.email"), member.email],
    [t("members.email_poste"), member.emailPoste || ROLE_POST_EMAILS[member.role]],
    [t("members.telephone"), member.telephone],
    [t("members.adresse"), member.adresse],
    [t("register.sexe"), member.sexe],
    [t("profile.situation"), member.situationProfessionnelle],
    [t("register.societe"), member.societe],
    [t("members.date_naissance"), member.dateNaissance ? formatDate(member.dateNaissance) : ""],
    [t("register.facebook"), member.urlFacebook],
    [t("register.linkedin"), member.urlLinkedIn],
    [t("register.langues"), member.langues],
    [t("register.competences"), member.competences],
    [t("register.hobbies"), member.hobbies],
    [t("register.points_forts"), member.pointsForts],
    [t("register.association"), member.association],
    [t("register.connaissance_zone"), member.connaissanceZone],
    [t("register.connaissance_jci"), member.connaissanceJCI],
    [t("register.points_developpement"), member.pointsDeveloppement],
    [t("register.parrain"), member.parrain],
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Button variant="outline" onClick={() => navigate("/members")}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t("common.retour")}
      </Button>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar className="h-24 w-24 ring-4 ring-primary/20">
              <AvatarImage src={member.photo} className="object-cover" />
              <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                {(member.prenom?.[0] || "").toUpperCase()}{(member.nom?.[0] || "").toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">{member.prenom} {member.nom}</CardTitle>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="outline">{translateMemberRole(member.role)}</Badge>
                <Badge variant={member.status === "actif" ? "default" : "secondary"}>
                  {translateMemberStatus(member.status)}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <h3 className="mb-4 flex items-center gap-2 font-semibold">
            <Eye className="h-4 w-4" />
            {t("profile.infos_personnelles")}
          </h3>
          <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
            {fields.map(([label, fieldValue]) => (
              <div key={label} className="min-w-0 rounded-lg border p-3">
                <span className="font-semibold text-muted-foreground">{label}</span>
                <p className="mt-1 break-words whitespace-pre-wrap">{renderFieldValue(label, fieldValue)}</p>
              </div>
            ))}
            <div className="min-w-0 rounded-lg border p-3">
              <span className="font-semibold text-muted-foreground">{t("members.inscrit_le")}</span>
              <p className="mt-1">{member.createdAt ? formatDate(member.createdAt) : t("common.non_renseigne")}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
