import { Mail, Phone, ExternalLink } from 'lucide-react';
import { WhatsAppIcon, TelegramIcon } from '@/components/PlatformIcons';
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
                <div className="w-10 h-10 rounded-lg bg-secondary/60 flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-6 h-6" />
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
                <div className="w-10 h-10 rounded-lg bg-secondary/60 flex items-center justify-center shrink-0">
                  <TelegramIcon className="w-6 h-6" />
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
