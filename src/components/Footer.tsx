import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-border/50 mt-32">
      <div className="container py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-semibold tracking-tight">
            E·Shop<span className="text-accent">.</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
            {t("footer.tagline")}
          </p>
        </div>
        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-4">{t("footer.shop")}</h4>
          <ul className="space-y-2 text-sm">
            <li>{t("footer.all")}</li>
            <li>{t("footer.newArrivals")}</li>
            <li>{t("footer.gift")}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-4">{t("footer.care")}</h4>
          <ul className="space-y-2 text-sm">
            <li>{t("footer.shippingLink")}</li>
            <li>{t("footer.returns")}</li>
            <li>{t("footer.contact")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="container py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <span>{t("footer.rights", { year: new Date().getFullYear() })}</span>
          <span>{t("footer.legal")}</span>
        </div>
      </div>
    </footer>
  );
}
