import { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import { noticeService } from '@/services/notice.service';
import { useQuery } from '@tanstack/react-query';
import { NoticeCard } from '@/components/NoticeCard';

export default function NoticesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const { data: notices = [], isLoading: loading } = useQuery({
    queryKey: ['notices'],
    queryFn: async () => {
      const res = await noticeService.getNotices();
      if (res.success && res.data) {
        return [...res.data].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
      }
      return [];
    },
  });

  const filteredNotices = notices.filter(
    (notice) =>
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (notice.publishedBy && notice.publishedBy.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-secondary/70 dark:from-secondary/25 via-secondary/45 dark:via-secondary/15 to-background py-8 sm:py-12 border-b border-border">
        <div className="container-wide text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#166534] dark:text-foreground mb-4">
            All Notices
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Official announcements, notices, and documents from our research group and department.
          </p>
        </div>
      </div>

      <div className="container-wide py-8">
        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search notices by title or publisher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors text-sm shadow-sm"
            />
          </div>
        </div>

        {/* Notices Grid */}
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-card border border-border rounded-xl overflow-hidden animate-pulse">
                  <div className="h-52 bg-secondary" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 w-4/5 bg-secondary rounded" />
                    <div className="h-4 w-1/2 bg-secondary rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredNotices.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl shadow-sm text-center py-16">
              <Bell className="w-12 h-12 mx-auto text-muted-foreground mb-4 opacity-50" />
              <p className="text-muted-foreground text-base">No notices found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNotices.map((notice) => (
                <NoticeCard key={notice.id} notice={notice} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
