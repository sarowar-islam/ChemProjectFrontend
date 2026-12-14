import { Link } from 'react-router-dom';
import { Bell, Calendar, ExternalLink, FileText, User } from 'lucide-react';
import { Notice } from '@/services/types';
import { inlineUrl } from '@/lib/utils';

function getFileType(url?: string): 'none' | 'image' | 'pdf' | 'doc' {
  if (!url) return 'none';
  const clean = url.split('?')[0].toLowerCase();
  if (clean.endsWith('.pdf')) return 'pdf';
  if (/\.(doc|docx|xls|xlsx|ppt|pptx|txt|csv|rtf)$/i.test(clean)) return 'doc';
  if (/\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(clean)) return 'image';
  if (url.includes('/image/upload/')) return 'image';
  return 'doc';
}

function getFileExtension(url?: string): string {
  if (!url) return 'FILE';
  const clean = url.split('?')[0];
  const ext = clean.split('.').pop();
  return ext && ext.length <= 5 ? ext.toUpperCase() : 'FILE';
}

function createSlug(title: string): string {
  if (!title) return '';
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function NoticeCard({ notice }: { notice: Notice }) {
  const fileType = getFileType(notice.fileUrl);
  const resolvedUrl = inlineUrl(notice.fileUrl);
  const slug = createSlug(notice.title) || notice.id;

  const cardContent = (
    <>
      {/* File Preview */}
      <div className="relative h-52 w-full bg-secondary/40 border-b border-border overflow-hidden flex items-center justify-center">
        {fileType === 'image' && notice.fileUrl ? (
          <img
            src={notice.fileUrl}
            alt={notice.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : fileType === 'pdf' && resolvedUrl ? (
          <div className="relative w-full h-full bg-white overflow-hidden">
            <iframe
              src={`${resolvedUrl}#page=1&view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
              title={notice.title}
              className="w-full h-full border-0 pointer-events-none"
              loading="lazy"
            />
            <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-red-600/90 text-white text-[10px] font-semibold tracking-wide shadow-sm">
              PDF
            </div>
          </div>
        ) : fileType === 'doc' && notice.fileUrl ? (
          <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
            <div className="p-3.5 rounded-2xl bg-accent/15 text-accent">
              <FileText className="w-9 h-9" />
            </div>
            <span className="px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground text-xs font-semibold">
              {getFileExtension(notice.fileUrl)} Document
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-muted-foreground/60">
            <Bell className="w-10 h-10" />
            <span className="text-xs">Notice</span>
          </div>
        )}
      </div>

      {/* Notice Title & Metadata Below Preview */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-heading font-semibold text-foreground text-base line-clamp-2 group-hover:text-accent transition-colors mb-3">
            {notice.title}
          </h3>
        </div>

        <div className="space-y-2 pt-3 border-t border-border/60">
          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5 truncate">
              <User className="w-3.5 h-3.5 text-accent shrink-0" />
              <span className="truncate">{notice.publishedBy || 'Department of Chemistry'}</span>
            </span>
            <span className="flex items-center gap-1 shrink-0 whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 text-accent" />
              {new Date(notice.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold text-accent">
            <span>View Full Notice</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </>
  );

  const cardClassName =
    'bg-card border border-border rounded-xl overflow-hidden hover:border-accent/40 hover:shadow-md transition-all duration-300 group shadow-sm flex flex-col cursor-pointer';

  if (notice.fileUrl) {
    return (
      <a
        href={resolvedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClassName}
      >
        {cardContent}
      </a>
    );
  }

  return (
    <Link to={`/notices/${slug}`} className={cardClassName}>
      {cardContent}
    </Link>
  );
}
