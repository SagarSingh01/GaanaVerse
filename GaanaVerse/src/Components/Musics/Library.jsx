import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    FiMusic,
    FiPlay,
    FiSearch,
    FiHeadphones,
    FiDisc,
    FiX,
    FiAlertCircle,
    FiArrowRight,
} from "react-icons/fi";
import useFetch from "../../Custom Hooks/useFetch";
import musicIcon from "../../assets/icon.png";

function Library() {
    const navigate = useNavigate();
    const [music, loading, error] = useFetch("/api/music");
    const [search, setSearch] = useState("");

    const tracks = useMemo(() => {
        if (!Array.isArray(music)) return [];
        return music;
    }, [music]);

    const filteredTracks = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return tracks;

        return tracks.filter((song) => {
            const title = song.title?.toLowerCase() || "";
            const artist = song.artist?.username?.toLowerCase() || "";

            return title.includes(query) || artist.includes(query);
        });
    }, [tracks, search]);

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#070B18] text-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="size-11 animate-spin rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />
                    <p className="text-sm font-medium text-slate-400">
                        Loading your library...
                    </p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#070B18] px-5 text-center text-white">
                <div className="flex size-16 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10">
                    <FiAlertCircle className="text-3xl text-red-400" />
                </div>

                <h2 className="text-xl font-bold">
                    Unable to load your library
                </h2>

                <p className="max-w-sm text-sm leading-6 text-slate-400">
                    Something went wrong while fetching the music.
                    Please try again in a moment.
                </p>

                <button
                    onClick={() => window.location.reload()}
                    className="mt-2 cursor-pointer rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                    Try Again
                </button>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#070B18] px-4 py-8 text-white sm:px-7 sm:py-10 lg:px-12 lg:py-12">
            {/* Background */}
            <div className="pointer-events-none absolute -right-40 -top-40 size-125 rounded-full bg-cyan-500/8 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 size-125 rounded-full bg-violet-600/8 blur-[100px]" />

            <div className="relative mx-auto max-w-7xl">
                {/* Page Header */}
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="relative mb-9 overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#14243B] via-[#10182B] to-[#17132D] p-6 sm:p-9 lg:p-11"
                >
                    <div className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full border border-cyan-300/10" />
                    <div className="pointer-events-none absolute -right-4 -top-12 size-64 rounded-full border border-violet-300/10" />
                    <div className="pointer-events-none absolute bottom-0 right-0 h-px w-2/3 bg-linear-to-l from-cyan-300/30 to-transparent" />

                    <div className="relative z-10 max-w-2xl">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/5 px-3.5 py-2">
                            <FiHeadphones size={13} className="text-cyan-300" />
                            <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-200">
                                YOUR MUSIC SPACE
                            </span>
                        </div>

                        <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                            Your{" "}
                            <span className="bg-linear-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                                Library.
                            </span>
                        </h1>

                        <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
                            All the music in one place. Explore the collection,
                            find your favourite sound, and enjoy listening.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                                <FiDisc size={17} className="text-cyan-300" />
                                <span className="text-xs font-bold tabular-nums text-white">
                                    {tracks.length}
                                </span>
                                <span className="text-xs text-slate-400">
                                    {tracks.length === 1 ? "Track" : "Tracks"}
                                </span>
                            </div>

                            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                                <FiMusic size={17} className="text-violet-300" />
                                <span className="text-xs font-semibold text-slate-300">
                                    Your listening collection
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Artwork */}
                    <div className="pointer-events-none absolute -right-5 top-1/2 hidden -translate-y-1/2 items-center justify-center lg:flex">
                        <div className="relative flex size-72 items-center justify-center">
                            <div className="absolute inset-0 rounded-full border border-cyan-300/10" />
                            <div className="absolute inset-8 rounded-full border border-violet-300/10" />
                            <div className="absolute inset-16 rounded-full border border-cyan-300/10" />

                            <div className="flex size-36 items-center justify-center rounded-4xl border border-white/10 bg-[#0B1223]/80 p-7 shadow-2xl shadow-black/30">
                                <img
                                    src={musicIcon}
                                    alt="GaanaVerse"
                                    className="size-full object-contain"
                                />
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Collection Heading and Search */}
                <section className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-2 flex items-center gap-2">
                            <span className="h-px w-6 bg-cyan-400" />
                            <p className="text-[10px] font-bold tracking-[0.22em] text-cyan-300">
                                MUSIC COLLECTION
                            </p>
                        </div>

                        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                            All Tracks
                            <span className="text-cyan-300">.</span>
                        </h2>

                        <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                            Browse and play music from GaanaVerse.
                        </p>
                    </div>

                    <div className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#111827] px-4 transition focus-within:border-cyan-400/40 sm:max-w-sm">
                        <FiSearch
                            size={17}
                            className="shrink-0 text-slate-500"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search songs or artists..."
                            aria-label="Search songs or artists"
                            className="w-full min-w-0 bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-slate-500"
                        />

                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                                className="cursor-pointer text-slate-500 transition hover:text-white"
                            >
                                <FiX size={17} />
                            </button>
                        )}
                    </div>
                </section>

                {/* Track Collection */}
                <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#101522] shadow-xl shadow-black/10">
                    {/* Collection Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                                <FiMusic size={17} />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-white">
                                    Music Library
                                </h3>
                                <p className="mt-0.5 text-[11px] text-slate-500">
                                    {filteredTracks.length}{" "}
                                    {filteredTracks.length === 1 ? "track" : "tracks"} available
                                </p>
                            </div>
                        </div>

                        <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold tabular-nums text-slate-400">
                            {filteredTracks.length} / {tracks.length}
                        </span>
                    </div>

                    {filteredTracks.length > 0 ? (
                        <>
                            {/* Desktop Table Header */}
                            <div className="hidden grid-cols-[55px_minmax(0,1fr)_minmax(0,0.7fr)_65px] items-center gap-4 border-b border-white/5 px-6 py-3 md:grid">
                                <span className="text-[10px] font-bold tracking-widest text-slate-600">
                                    #
                                </span>
                                <span className="text-[10px] font-bold tracking-widest text-slate-600">
                                    TITLE
                                </span>
                                <span className="text-[10px] font-bold tracking-widest text-slate-600">
                                    ARTIST
                                </span>
                                <span className="text-center text-[10px] font-bold tracking-widest text-slate-600">
                                    PLAY
                                </span>
                            </div>

                            <div className="divide-y divide-white/5">
                                {filteredTracks.map((song, index) => (
                                    <motion.div
                                        key={song._id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.25,
                                            delay: Math.min(index * 0.025, 0.2),
                                        }}
                                        className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 transition-colors hover:bg-white/5 md:grid-cols-[55px_minmax(0,1fr)_minmax(0,0.7fr)_65px] md:gap-4 md:px-6"
                                    >
                                        {/* Track Number */}
                                        <span className="hidden text-xs font-semibold tabular-nums text-slate-600 transition group-hover:text-cyan-300 md:block">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        {/* Track Information */}
                                        <button
                                            onClick={() => navigate(`/music/${song._id}`)}
                                            aria-label={`Play ${song.title || "track"}`}
                                            className="flex min-w-0 cursor-pointer items-center gap-3 text-left sm:gap-4"
                                        >
                                            <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-linear-to-br from-cyan-400/10 to-violet-500/20 sm:size-14">
                                                <img
                                                    src={musicIcon}
                                                    alt=""
                                                    loading="lazy"
                                                    className="size-9 object-contain sm:size-10"
                                                />

                                                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                                                    <FiPlay
                                                        size={17}
                                                        className="text-white"
                                                    />
                                                </div>
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <h4 className="line-clamp-1 wrap-break-word text-sm font-bold text-white transition group-hover:text-cyan-300 sm:text-[15px]">
                                                    {song.title || "Untitled Track"}
                                                </h4>

                                                <p className="mt-1 truncate text-xs text-slate-500 md:hidden">
                                                    {song.artist?.username || "Unknown Artist"}
                                                </p>
                                            </div>
                                        </button>

                                        {/* Artist */}
                                        <p className="hidden truncate text-sm font-medium text-slate-400 md:block">
                                            {song.artist?.username || "Unknown Artist"}
                                        </p>

                                        {/* Play Action */}
                                        <button
                                            onClick={() => navigate(`/music/${song._id}`)}
                                            aria-label={`Play ${song.title || "track"}`}
                                            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:border-cyan-300/30 hover:bg-cyan-400 hover:text-slate-950 md:mx-auto"
                                        >
                                            <FiPlay size={15} className="ml-0.5" />
                                        </button>
                                    </motion.div>
                                ))}
                            </div>
                        </>
                    ) : (
                        /* Empty State */
                        <div className="flex min-h-80 flex-col items-center justify-center px-5 py-16 text-center">
                            <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                                <FiMusic className="text-3xl text-slate-500" />
                            </div>

                            <h3 className="text-lg font-bold text-white">
                                {search ? "No tracks found" : "Your library is empty"}
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                {search
                                    ? "We couldn't find any songs or artists matching your search. Try another keyword."
                                    : "There are no tracks available right now. Check back later for new music."}
                            </p>

                            {search && (
                                <button
                                    onClick={() => setSearch("")}
                                    className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                                >
                                    Clear Search
                                    <FiArrowRight size={14} />
                                </button>
                            )}
                        </div>
                    )}
                </section>

                {/* Bottom Note */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center">
                    <FiHeadphones size={15} className="text-cyan-300" />
                    <p className="text-[10px] font-semibold tracking-wider text-slate-500 sm:text-xs">
                        FIND YOUR SOUND. ENJOY EVERY MOMENT.
                    </p>
                </div>
            </div>
        </main>
    );
}

export default Library