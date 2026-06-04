import Link from "next/link";

export const dynamic = "force-static";

export default function Home() {
  return (
    <div className="min-h-dvh bg-white text-slate-950">
      <main className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden px-6">
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-slate-950/15 sm:inset-8"
        />

        <div
          aria-hidden="true"
          className="absolute left-4 top-4 size-10 border-l-2 border-t-2 border-primary sm:left-8 sm:top-8"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-4 right-4 size-10 border-b-2 border-r-2 border-primary sm:bottom-8 sm:right-8"
        />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-x-8 top-1/2 -z-10 h-px -rotate-3 bg-primary sm:-inset-x-16"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-x-5 bottom-0 -z-10 h-px rotate-2 bg-slate-950/25 sm:-inset-x-10"
          />

          <h1 className="relative text-balance text-center text-7xl font-black sm:text-8xl lg:text-9xl">
            <span
              aria-hidden="true"
              className="absolute left-1 top-1 -z-10 text-transparent [-webkit-text-stroke:1px_var(--color-primary)]"
            >
              NewsX
            </span>
            News<span className="text-primary">X</span>
          </h1>

          <div
            aria-hidden="true"
            className="absolute -right-6 -top-5 size-4 rotate-12 border border-primary sm:-right-10 sm:-top-7"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-6 size-3 rounded-full bg-primary sm:-bottom-7 sm:-left-10"
          />
        </div>

        <div className="absolute bottom-9 left-1/2 -translate-x-1/2 sm:bottom-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-primary"
          />
          <a
            href="#next"
            aria-label="Scroll down"
            className="relative flex size-14 items-center justify-center border-2 border-slate-950 bg-white text-primary transition-colors duration-150 hover:bg-slate-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:bg-primary active:text-white"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
            >
              <path
                d="M12 4v15m0 0 6-6m-6 6-6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </main>

      <section
        id="next"
        className="relative isolate flex min-h-dvh scroll-mt-0 items-center justify-center overflow-hidden bg-primary px-6 py-24 text-white"
      >
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-white/30 sm:inset-8"
        />

        <div
          aria-hidden="true"
          className="absolute left-4 top-4 size-10 border-l-2 border-t-2 border-white sm:left-8 sm:top-8"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-4 right-4 size-10 border-b-2 border-r-2 border-white sm:bottom-8 sm:right-8"
        />

        <div className="relative flex w-full max-w-4xl flex-col gap-10 items-center text-center">
          <div
            aria-hidden="true"
            className="mb-8 flex size-14 rotate-6 items-center justify-center border-2 border-white sm:size-16"
          >
            <span className="size-3 rounded-full bg-white" />
          </div>

          <h2 className="max-w-3xl text-balance text-5xl font-black leading-none sm:text-7xl lg:text-8xl">
            Still scrolling?
          </h2>
          <p className="max-w-xl text-pretty text-base font-medium text-white/80 sm:text-lg">
            Good. Your reward is today&apos;s finest collection of headlines,
            hot takes, and things your group chat missed.
          </p>

          <div className="relative mt-10 w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2 translate-y-2 bg-slate-950"
            />
            <Link
              href="/news"
              className="relative ps-10 flex min-h-16 w-full items-center justify-between gap-6 border-2 border-slate-950 bg-white px-6 py-4 text-left text-base font-black text-slate-950 transition-colors duration-150 hover:bg-slate-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:bg-primary active:text-white sm:px-8 sm:py-5 sm:text-lg"
            >
              Show me the chaos
              <span className="flex size-9 shrink-0 items-center justify-center bg-primary text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-5"
                >
                  <path
                    d="M5 12h14m0 0-5-5m5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
