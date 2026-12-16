import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Rss, Smartphone } from "lucide-react";
import logo from "@/assets/logo.png";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { settings } = useSiteSettings();
  const { t } = useTranslation();
  const cleanPhoneHref = `tel:${(settings.contact_phone || "").replace(/[^\d+]/g, "")}`;

  return (
    <footer className="bg-gradient-hero text-foreground dark border-t border-border/20">
      <div className="container mx-auto px-4 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 sm:gap-10">
          <div>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <img src={logo} alt="TechBridge logo" className="h-9 w-9 rounded-lg object-cover" />
              <span className="font-heading font-bold text-xl text-foreground">
                TECHBRIDGE
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:col-span-2 lg:gap-10">
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">
                {t("footer.quickLinks")}
              </h3>
              <div className="flex flex-col gap-2.5">
                {[
                  { key: "about", to: "/about" },
                  { key: "programs", to: "/programs" },
                  { key: "projects", to: "/projects" },
                  { key: "services", to: "/services" },
                  { key: "blog", to: "/blog" },
                  { key: "contact", to: "/contact" },
                ].map((l) => (
                  <Link
                    key={l.key}
                    to={l.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors py-0.5"
                  >
                    {t(`nav.${l.key}`)}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">
                {t("footer.programs")}
              </h3>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: t("footer.hackathons"), to: "/events?type=hackathon" },
                  { label: t("footer.bootcamps"), to: "/events?type=bootcamp" },
                  { label: t("footer.internships"), to: "/programs" },
                  { label: t("footer.workshops"), to: "/events?type=workshop" },
                  { label: t("footer.innovation"), to: "/projects" },
                ].map((p) => (
                  <Link
                    key={p.label}
                    to={p.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors py-0.5"
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">
              {t("nav.contact")}
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors break-all"
              >
                <Mail size={16} className="text-[hsl(230,80%,70%)] shrink-0" />
                <span>{settings.contact_email}</span>
              </a>
              <a
                href={cleanPhoneHref}
                className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone size={16} className="text-[hsl(230,80%,70%)] shrink-0" />
                <span>{settings.contact_phone}</span>
              </a>
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <MapPin size={16} className="text-[hsl(230,80%,70%)] shrink-0" />
                <span>{settings.office_address.split("\n")[0]}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[hsl(222,20%,18%)] mt-10 pt-6 sm:mt-12 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-xs sm:text-sm text-muted-foreground">© {new Date().getFullYear()} TechBridge. {t("footer.rights")}</p>
          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">
              {t("footer.terms")}
            </Link>
            <Link to="/install" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
              <Smartphone size={14} /> {t("footer.install")}
            </Link>
            <a
              href={`${import.meta.env.VITE_SUPABASE_URL || "https://rmtusfikecejennwrkxr.supabase.co"}/functions/v1/rss`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
            >
              <Rss size={14} /> RSS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
