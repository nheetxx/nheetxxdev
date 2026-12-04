import type { ReactNode } from "react";

export function SkeletonBlock({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block animate-pulse rounded bg-elevated ${className}`} />;
}

function SkeletonLines({ count = 3 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonBlock
          key={index}
          className={`h-3 ${index === count - 1 ? "w-2/3" : "w-full"}`}
        />
      ))}
    </div>
  );
}

function SkeletonHeader() {
  return (
    <header className="border-b border-line pb-6">
      <SkeletonBlock className="h-9 w-48 sm:h-10" />
      <SkeletonBlock className="mt-3 h-4 w-72 max-w-full" />
    </header>
  );
}

function SkeletonCard({ children }: { children: ReactNode }) {
  return <article className="terminal-window border border-line bg-surface p-6">{children}</article>;
}

function HomeSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col px-6 pb-14 sm:px-10 lg:mx-0 lg:px-8">
      <SkeletonBlock className="-mx-6 h-[24vh] min-h-36 rounded-none border-y border-line sm:-mx-10 lg:-mx-8" />
      <SkeletonBlock className="-mt-14 ml-2 size-28 rounded-2xl border-[6px] border-bg" />
      <SkeletonBlock className="mt-6 h-9 w-80 max-w-full" />
      <SkeletonBlock className="mt-3 h-4 w-48" />
      <div className="mt-8 max-w-3xl"><SkeletonLines count={2} /></div>
      <div className="mt-7 flex gap-2">
        {Array.from({ length: 4 }, (_, index) => <SkeletonBlock key={index} className="size-10" />)}
      </div>
      <SkeletonCard>
        <SkeletonBlock className="h-6 w-56" />
        <SkeletonBlock className="mt-3 h-4 w-72 max-w-full" />
        <SkeletonBlock className="mt-5 h-10 w-32" />
      </SkeletonCard>
    </div>
  );
}

function ArticleSkeleton() {
  return (
    <>
      <SkeletonHeader />
      <div className="max-w-3xl py-8"><SkeletonLines count={5} /></div>
      {[0, 1, 2].map((item) => (
        <div key={item} className="max-w-3xl border-t border-line py-7">
          <SkeletonBlock className="h-6 w-48" />
          <div className="mt-4"><SkeletonLines count={3} /></div>
        </div>
      ))}
    </>
  );
}

function TimelineSkeleton() {
  return (
    <>
      <SkeletonHeader />
      <div className="flex flex-col gap-5 border-l border-line pl-6">
        {[0, 1, 2].map((item) => (
          <SkeletonCard key={item}>
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="mt-4 h-6 w-56 max-w-full" />
            <SkeletonBlock className="mt-3 h-4 w-40" />
            <div className="mt-5"><SkeletonLines count={2} /></div>
          </SkeletonCard>
        ))}
      </div>
    </>
  );
}

function PortofolioSkeleton() {
  return (
    <>
      <SkeletonHeader />
      {[0, 1, 2].map((item) => (
        <div key={item} className="grid gap-3 border-b border-line py-5 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <SkeletonBlock className="h-4 w-28" />
          <SkeletonBlock className="h-9 w-full" />
        </div>
      ))}
      <div className="mt-4">
        <SkeletonBlock className="h-7 w-48" />
        <SkeletonBlock className="mt-5 aspect-video w-full" />
      </div>
      <SkeletonBlock className="mt-8 h-7 w-36" />
      <div className="grid gap-4 lg:grid-cols-2">
        {[0, 1].map((item) => (
          <SkeletonCard key={item}>
            <SkeletonBlock className="h-6 w-48" />
            <div className="mt-5"><SkeletonLines count={3} /></div>
          </SkeletonCard>
        ))}
      </div>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <>
      <SkeletonHeader />
      <SkeletonCard>
        <SkeletonBlock className="h-6 w-48" />
        <SkeletonBlock className="mt-3 h-4 w-64 max-w-full" />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[0, 1, 2, 3].map((item) => <SkeletonBlock key={item} className="h-20" />)}
        </div>
      </SkeletonCard>
      <SkeletonCard>
        <SkeletonBlock className="h-6 w-56" />
        <div className="mt-6 grid grid-flow-col grid-rows-7 auto-cols-[11px] gap-1">
          {Array.from({ length: 140 }, (_, index) => <SkeletonBlock key={index} className="size-[11px] rounded-[2px]" />)}
        </div>
      </SkeletonCard>
    </>
  );
}

function ContactSkeleton() {
  return (
    <>
      <SkeletonHeader />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
        <SkeletonCard>
          <SkeletonBlock className="h-6 w-44" />
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {[0, 1].map((item) => <SkeletonBlock key={item} className="h-16" />)}
          </div>
          <SkeletonBlock className="mt-5 h-16 w-full" />
          <SkeletonBlock className="mt-5 h-32 w-full" />
          <SkeletonBlock className="mt-5 h-10 w-36" />
        </SkeletonCard>
        <div className="flex flex-col gap-4">
          {[0, 1].map((item) => (
            <SkeletonCard key={item}>
              <SkeletonBlock className="h-6 w-40" />
              <SkeletonBlock className="mt-5 h-10 w-full" />
            </SkeletonCard>
          ))}
        </div>
      </div>
    </>
  );
}

function GuestbookSkeleton() {
  return (
    <>
      <SkeletonHeader />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
        {[0, 1].map((item) => (
          <SkeletonCard key={item}>
            <SkeletonBlock className="h-6 w-40" />
            <div className="mt-6 flex items-center gap-3">
              <SkeletonBlock className="size-10 rounded-full" />
              <SkeletonBlock className="h-4 w-36" />
            </div>
            <div className="mt-4"><SkeletonLines count={3} /></div>
            <SkeletonBlock className="mt-6 h-10 w-full" />
          </SkeletonCard>
        ))}
      </div>
    </>
  );
}

const skeletons = {
  home: HomeSkeleton,
  about: ArticleSkeleton,
  experience: TimelineSkeleton,
  portofolio: PortofolioSkeleton,
  dashboard: DashboardSkeleton,
  contact: ContactSkeleton,
  guestbook: GuestbookSkeleton,
} as const;

export function PageSkeleton({ page }: { page: keyof typeof skeletons }) {
  const Content = skeletons[page];

  return (
    <section
      role="status"
      aria-label="Loading page"
      className="mx-auto flex min-h-[60vh] w-full max-w-5xl flex-col gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:mx-0 lg:px-12 lg:py-20"
    >
      <Content />
      <span className="sr-only">Loading page content…</span>
    </section>
  );
}
