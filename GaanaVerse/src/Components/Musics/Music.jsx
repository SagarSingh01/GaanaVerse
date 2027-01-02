import useFetch from "../../Custom Hooks/useFetch";
import { FaPlay } from "react-icons/fa";
import { FiDisc, FiHeadphones, FiMusic } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MusicSkeleton from "./MusicSkeleton";
import MusicError from "./MusicError";
import musicIcon from "../../assets/icon.png";

const Music = () => {
    const [music, loading, error] = useFetch("/api/music");
    const navigate = useNavigate();

    if (loading) return <MusicSkeleton />;
    if (error) return <MusicError />;

    return (
        <main className="relative isolate min-h-screen overflow-hidden bg-[#070B18] px-4 py-8 text-white sm:px-7 sm:py-10 lg:px-12 lg:py-14">
            {/* Background */}
            <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-125 rounded-full bg-cyan-500/8 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-125 rounded-full bg-violet-600/8 blur-[100px]" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.07),transparent_55%)]" />

            <div className="mx-auto max-w-7xl">
                {/* Hero */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative mb-14 overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#14243B] via-[#10182B] to-[#15102B] p-6 shadow-2xl shadow-black/20 sm:rounded-4xl sm:p-9 lg:mb-16 lg:p-12"
                >
                    {/* Decorative Elements */}
                    <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full border border-cyan-300/10" />
                    <div className="pointer-events-none absolute -right-8 -top-16 size-64 rounded-full border border-violet-300/10" />
                    <div className="pointer-events-none absolute bottom-0 right-0 h-px w-2/3 bg-linear-to-l from-cyan-300/30 to-transparent" />

                    <div className="relative z-10 max-w-2xl">
                        <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-cyan-300/15 bg-cyan-300/5 px-3.5 py-2">
                            <span className="size-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]" />
                            <span className="text-[10px] font-bold tracking-[0.22em] text-cyan-200">
                                YOUR SOUND. YOUR WORLD.
                            </span>
                        </div>

                        <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
                            Find your
                            <span className="mt-1 block bg-linear-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                                own rhythm.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
                            From the tracks you love to the sounds you have
                            yet to discover. Your next favourite song starts here.
                        </p>

                        <div className="mt-8">
                            <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                                <FiHeadphones className="text-violet-300" size={17} />
                                <span className="text-xs font-semibold text-slate-300">
                                    Made for your moments
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Artwork */}
                    <div className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 items-center justify-center lg:flex">
                        <div className="relative flex size-80 items-center justify-center">
                            <div className="absolute inset-0 rounded-full border border-cyan-300/10" />
                            <div className="absolute inset-7 rounded-full border border-violet-300/15" />
                            <div className="absolute inset-14 rounded-full border border-cyan-300/15" />

                            <div className="absolute size-52 rounded-full bg-linear-to-br from-cyan-400/10 to-violet-500/10" />

                            <div className="relative flex size-40 items-center justify-center rounded-4xl border border-white/10 bg-[#0B1223]/80 p-7 shadow-2xl shadow-black/40">
                                <img
                                    src={musicIcon}
                                    alt="GaanaVerse"
                                    className="size-full object-contain drop-shadow-[0_0_22px_rgba(34,211,238,0.25)]"
                                />
                            </div>

                            <span className="absolute right-10 top-14 size-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,0.9)]" />
                            <span className="absolute bottom-14 left-10 size-2 rounded-full bg-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.8)]" />
                        </div>
                    </div>
                </motion.section>

                {/* Library Header */}
                <section>
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <div className="mb-2 flex items-center gap-2">
                                <span className="h-px w-6 bg-cyan-400" />
                                <p className="text-[10px] font-bold tracking-[0.24em] text-cyan-300">
                                    THE SOUND LIBRARY
                                </p>
                            </div>

                            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                                Explore tracks
                                <span className="text-cyan-300">.</span>
                            </h2>

                            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                                A collection of sounds worth listening to.
                            </p>
                        </div>

                        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2.5">
                            <FiDisc className="text-cyan-300" size={15} />

                            <span className="text-xs font-bold tabular-nums text-slate-300">
                                {music?.length || 0}
                            </span>

                            <span className="text-[10px] font-semibold tracking-wider text-slate-500">
                                {(music?.length || 0) === 1 ? "TRACK" : "TRACKS"}
                            </span>
                        </div>
                    </div>

                    {/* Music Grid */}
                    {music?.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                            {music.map((song, index) => (
                                <motion.article
                                    key={song._id}
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: Math.min(index * 0.045, 0.25),
                                        ease: "easeOut",
                                    }}
                                    className="group min-w-0"
                                >
                                    {/* Track Card */}
                                    <button
                                        type="button"
                                        onClick={() => navigate(`/music/${song._id}`)}
                                        aria-label={`Play ${song.title}`}
                                        className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#10192B] text-left shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-2xl hover:shadow-cyan-950/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                                    >
                                        {/* Artwork Background */}
                                        <div className="absolute inset-0 bg-linear-to-br from-[#1B2E49] via-[#111B30] to-[#17132D]" />
                                        <div className="absolute inset-0 bg-linear-to-t from-[#080D19]/90 via-transparent to-transparent" />

                                        {/* Artwork Rings */}
                                        <div className="absolute left-1/2 top-[43%] aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10 transition-transform duration-700 group-hover:scale-105" />
                                        <div className="absolute left-1/2 top-[43%] aspect-square w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/10" />

                                        {/* Main Artwork */}
                                        <div className="absolute left-1/2 top-[43%] flex size-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.75rem] border border-white/10 bg-[#0A1222]/80 p-5 shadow-2xl shadow-black/30 transition-transform duration-500 group-hover:scale-105 sm:size-36">
                                            <img
                                                src={musicIcon}
                                                alt=""
                                                className="size-full object-contain drop-shadow-[0_0_18px_rgba(34,211,238,0.25)]"
                                                loading="lazy"
                                            />
                                        </div>

                                        {/* Top Label */}
                                        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5">
                                            <FiMusic className="text-cyan-300" size={12} />

                                            <span className="text-[9px] font-bold tracking-[0.16em] text-slate-300">
                                                GAANAVERSE
                                            </span>
                                        </div>

                                        {/* Bottom Details */}
                                        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="mb-1.5 text-[9px] font-bold tracking-[0.2em] text-cyan-300">
                                                    NOW DISCOVERING
                                                </p>

                                                <h3
                                                    title={song.title}
                                                    className="truncate text-lg font-extrabold tracking-tight text-white sm:text-xl"
                                                >
                                                    {song.title}
                                                </h3>

                                                <p className="mt-1 text-[10px] font-medium tracking-wider text-slate-400">
                                                    AUDIO TRACK
                                                </p>
                                            </div>

                                            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-950/30 transition duration-300 group-hover:scale-105 group-hover:rounded-full group-hover:bg-cyan-200">
                                                <FaPlay size={13} className="ml-0.5" />
                                            </span>
                                        </div>

                                        {/* Top Accent */}
                                        <div className="absolute left-1/2 top-0 h-0.5 w-1/3 -translate-x-1/2 bg-linear-to-r from-transparent via-cyan-300 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                    </button>
                                </motion.article>
                            ))}
                        </div>
                    ) : (
                        /* Empty State */
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="relative flex min-h-95 flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#111D32] to-[#11102A] px-5 py-12 text-center sm:rounded-4xl"
                        >
                            <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-cyan-400/5 blur-3xl" />
                            <div className="pointer-events-none absolute -bottom-20 -left-20 size-64 rounded-full bg-violet-500/5 blur-3xl" />

                            <div className="relative mb-7 flex size-24 items-center justify-center rounded-3xl border border-cyan-300/15 bg-[#0A1222] p-5 shadow-xl shadow-black/20">
                                <img
                                    src={musicIcon}
                                    alt="GaanaVerse"
                                    className="size-full object-contain"
                                />
                            </div>

                            <p className="relative mb-3 text-[10px] font-bold tracking-[0.25em] text-cyan-300">
                                THE SOUND LIBRARY
                            </p>

                            <h3 className="relative text-2xl font-black tracking-tight text-white sm:text-3xl">
                                Nothing playing yet.
                            </h3>

                            <p className="relative mt-3 max-w-sm text-sm leading-7 text-slate-400">
                                There are no tracks available right now.
                                Check back soon and discover something new.
                            </p>

                            <div className="relative mt-7 flex items-center gap-2 text-xs font-semibold text-slate-500">
                                <FiHeadphones className="text-violet-300" size={15} />
                                Your next favourite track is waiting.
                            </div>
                        </motion.div>
                    )}
                </section>

                {/* Footer Accent */}
                <div className="mt-14 flex items-center justify-center gap-3 sm:mt-16">
                    <span className="h-px w-10 bg-linear-to-r from-transparent to-white/10" />

                    <span className="text-[9px] font-bold tracking-[0.3em] text-slate-600">
                        MUSIC. CREATIVITY. CONNECTION.
                    </span>

                    <span className="h-px w-10 bg-linear-to-l from-transparent to-white/10" />
                </div>
            </div>
        </main>
    );
};

export default Music