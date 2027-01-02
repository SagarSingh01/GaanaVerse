const MusicSkeleton = () => {
    return (
        <section className="w-full px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADER */}
                <div className="mb-7 flex animate-pulse items-center justify-between">
                    <div className="space-y-2">
                        <div className="h-7 w-40 rounded-lg bg-white/10" />
                        <div className="h-3 w-56 max-w-full rounded-md bg-white/5" />
                    </div>
                    <div className="hidden h-9 w-24 rounded-xl bg-white/5 sm:block" />
                </div>

                {/* MUSIC GRID */}
                <div className="grid animate-pulse grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
                    {Array.from({ length: 10 }).map((_, index) => (
                        <div
                            key={index}
                            className="group min-w-0 overflow-hidden rounded-2xl border border-white/5 bg-[#0D1425] p-3 transition sm:p-4"
                        >
                            {/* ALBUM ARTWORK */}
                            <div className="relative aspect-square overflow-hidden rounded-xl border border-white/5 bg-linear-to-br from-[#1B2B48] via-[#111A30] to-[#090D19]">
                                <div className="absolute inset-0 bg-linear-to-tr from-cyan-400/5 via-transparent to-violet-400/10" />

                                <div className="absolute inset-4 rounded-full border border-cyan-300/10" />
                                <div className="absolute inset-8 rounded-full border border-white/5" />

                                <div className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-cyan-300/10 bg-white/5 sm:size-16">
                                    <div className="size-7 rounded-full bg-linear-to-br from-cyan-400/20 to-violet-500/20 sm:size-8" />
                                </div>

                                {/* PLAY BUTTON PLACEHOLDER */}
                                <div className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full border border-white/10 bg-black/30 sm:size-10">
                                    <div className="ml-0.5 size-3 rounded-sm bg-cyan-300/30" />
                                </div>
                            </div>

                            {/* TRACK DETAILS */}
                            <div className="mt-4 min-w-0 space-y-3">
                                <div className="h-4 w-4/5 rounded-md bg-white/10" />
                                <div className="h-3 w-1/2 rounded-md bg-white/5" />
                            </div>

                            {/* BOTTOM DETAILS */}
                            <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-3">
                                <div className="flex items-center gap-2">
                                    <div className="size-6 rounded-full bg-cyan-400/10" />
                                    <div className="h-2 w-12 rounded-full bg-white/5" />
                                </div>

                                <div className="flex items-center gap-1">
                                    <div className="h-1.5 w-1 rounded-full bg-cyan-400/20" />
                                    <div className="h-2.5 w-1 rounded-full bg-cyan-400/30" />
                                    <div className="h-2 w-1 rounded-full bg-cyan-400/20" />
                                    <div className="h-3 w-1 rounded-full bg-cyan-400/30" />
                                    <div className="h-1.5 w-1 rounded-full bg-cyan-400/20" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MusicSkeleton