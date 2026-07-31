import { Instagram, MessageCircle, Mail } from "lucide-react";
import mark from "@/assets/cleanpay-mark.png.asset.json";

const social = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/5500000000000" },
  { icon: Mail, label: "Email", href: "mailto:contato@cleanpay.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={mark.url}
            alt="CleanPay"
            width={28}
            height={28}
            loading="lazy"
            className="h-7 w-7 shrink-0 rounded-full object-cover"
          />
          <span className="truncate text-xs font-semibold tracking-[0.18em] text-muted-foreground">
            CLEAN PAY
          </span>
        </div>

        <div className="flex items-center gap-5">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <s.icon size={18} />
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
          <a href="#" className="transition-colors hover:text-foreground">
            Política de Privacidade
          </a>
          <a href="#" className="transition-colors hover:text-foreground">
            Termos de Uso
          </a>
        </div>
      </div>
    </footer>
  );
}
