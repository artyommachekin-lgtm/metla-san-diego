import Image from 'next/image';
import Link from 'next/link';
import { formatMonth, type RecentClean } from '@/data/recent-cleans';

// Server component: one job entry (photo, month, area, service, the owner's words).
export default function RecentCleanCard({ entry, linkArea = true }: { entry: RecentClean; linkArea?: boolean }) {
  const [main, second] = entry.photos;
  return (
    <article className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className={second ? 'grid grid-cols-2 gap-1' : ''}>
        {[main, second].filter(Boolean).map((p) => (
          <Image
            key={p!.src}
            src={p!.src}
            width={p!.width}
            height={p!.height}
            alt={p!.alt}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 480px"
            className="w-full h-64 object-cover"
          />
        ))}
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-teal-700 font-semibold mb-2">
          {formatMonth(entry.month)} &middot;{' '}
          {entry.areaSlug && linkArea ? (
            <Link href={`/location/${entry.areaSlug}`} className="underline hover:text-teal-900">
              {entry.areaLabel}
            </Link>
          ) : (
            entry.areaLabel
          )}{' '}
          &middot;{' '}
          <Link href={`/service/${entry.serviceSlug}`} className="underline hover:text-teal-900">
            {entry.serviceLabel}
          </Link>
        </p>
        <div className="text-slate-700 leading-relaxed space-y-3">
          {entry.text.split('\n\n').map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
