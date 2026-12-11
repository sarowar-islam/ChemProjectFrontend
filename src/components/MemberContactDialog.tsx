import { Mail, Phone, ExternalLink } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { TeamMember } from '@/services/types';

interface MemberContactDialogProps {
  member: TeamMember;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function sanitizeTel(raw: string): string {
  return raw.trim().replace(/[^\d+]/g, '');
}

function sanitizeWhatsapp(raw: string): string {
  return raw.replace(/\D/g, '');
}

function buildTelegramHref(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  if (trimmed.startsWith('@')) {
    return `https://t.me/${trimmed.slice(1)}`;
  }
  if (/[a-zA-Z]/.test(trimmed)) {
    return `https://t.me/${trimmed}`;
  }
  const digits = trimmed.replace(/\D/g, '');
  return `https://t.me/+${digits}`;
}

export function hasPublicContact(member: TeamMember): boolean {
  const showEmail = Boolean(member.email?.trim()) && member.isEmailPublic !== false;
  const showNumbers = member.isContactPublic !== false;
  const showPhone = showNumbers && Boolean(member.phone?.trim());
  const showWhatsapp = showNumbers && Boolean(member.whatsapp?.trim());
  const showTelegram = showNumbers && Boolean(member.telegram?.trim());
  return showEmail || showPhone || showWhatsapp || showTelegram;
}

export function MemberContactDialog({ member, open, onOpenChange }: MemberContactDialogProps) {
  const showNumbers = member.isContactPublic !== false;
  const phone = showNumbers ? member.phone?.trim() : undefined;
  const whatsapp = showNumbers ? member.whatsapp?.trim() : undefined;
  const telegram = showNumbers ? member.telegram?.trim() : undefined;
  const email = member.isEmailPublic !== false ? member.email?.trim() : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Contact {member.name}</DialogTitle>
          <DialogDescription>
            Choose a platform below to reach out directly.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 pt-2">
          {phone && (
            <a
              href={`tel:${sanitizeTel(phone)}`}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-card hover:bg-secondary/70 hover:border-accent/40 transition-all group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Mobile Number</p>
                  <p className="text-sm font-semibold text-foreground truncate">{phone}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
            </a>
          )}

          {whatsapp && (
            <a
              href={`https://wa.me/${sanitizeWhatsapp(whatsapp)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-card hover:bg-secondary/70 hover:border-accent/40 transition-all group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 text-green-600 dark:text-green-400 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406.016.594.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.766 1.266 1.656 2.047 1.141 1.016 2.094 1.328 2.406 1.484.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">WhatsApp</p>
                  <p className="text-sm font-semibold text-foreground truncate">{whatsapp}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
            </a>
          )}

          {telegram && (
            <a
              href={buildTelegramHref(telegram)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-card hover:bg-secondary/70 hover:border-accent/40 transition-all group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Telegram</p>
                  <p className="text-sm font-semibold text-foreground truncate">{telegram}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
            </a>
          )}

          {email && (
            <a
              href={`mailto:${email}`}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-card hover:bg-secondary/70 hover:border-accent/40 transition-all group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Email</p>
                  <p className="text-sm font-semibold text-foreground truncate">{email}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
            </a>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
