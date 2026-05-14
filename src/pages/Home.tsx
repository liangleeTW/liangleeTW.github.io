import Terminal from "@/components/Terminal";

const Home = () => {
    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-200 p-3 sm:p-6">
            <section className="mx-auto flex h-[calc(100vh-1.5rem)] max-w-6xl flex-col overflow-hidden rounded-[14px] border border-zinc-800 bg-zinc-950 shadow-2xl ring-1 ring-white/5 sm:h-[calc(100vh-3rem)]">
                <div className="flex h-10 shrink-0 items-center border-b border-zinc-800 bg-zinc-900/95 px-4">
                    <div className="flex items-center gap-2" aria-hidden="true">
                        <span className="h-3 w-3 rounded-full border border-red-900/60 bg-red-500" />
                        <span className="h-3 w-3 rounded-full border border-yellow-900/60 bg-yellow-400" />
                        <span className="h-3 w-3 rounded-full border border-green-900/60 bg-green-500" />
                    </div>
                    <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-xs font-medium text-zinc-400">
                        lianglee@portfolio: ~
                    </div>
                </div>
                <div className="min-h-0 flex-1 font-mono text-sm text-zinc-200 sm:text-base">
                    <Terminal />
                </div>
            </section>
        </main>
    );
};

export default Home;
