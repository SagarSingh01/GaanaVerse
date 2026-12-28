import useFetch from "../../Custom Hooks/useFetch";
import { FaPlay } from "react-icons/fa";
import { FiDisc, FiHeadphones } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MusicSkeleton from "./MusicSkeleton";
import MusicError from "./MusicError";
import musicIcon from "../../assets/icon.png"

const Music = () => {

    const [music, loading, error] = useFetch("/api/music");
    const navigate = useNavigate();

    if (loading) return <MusicSkeleton />;
    if (error) return <MusicError />;

    return (
        <div className="relative isolate min-h-screen overflow-hidden bg-[#070B18] px-5 py-10 text-white sm:px-8 sm:py-14 lg:px-12">
            {/* Ambient Background */}
            <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-125 rounded-full bg-cyan-500/10 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-112.5 rounded-full bg-violet-600/10 blur-[120px]" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.07),transparent_45%)]" />

            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative mb-14 overflow-hidden rounded-4xl border border-white/10 bg-linear-to-br from-slate-900 via-[#10182B] to-[#11102B] p-7 shadow-2xl shadow-black/30 sm:p-10 lg:p-12"
            >
                <div className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full border border-cyan-400/10" />
                <div className="pointer-events-none absolute -right-5 -top-14 size-60 rounded-full border border-violet-400/10" />
                <div className="pointer-events-none absolute right-10 top-10 size-40 rounded-full bg-cyan-400/10 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
                        <motion.span
                            animate={{ opacity: [1, 0.35, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="size-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
                        />
                        <p className="text-[10px] font-extrabold tracking-[0.25em] text-cyan-300">
                            YOUR SOUND. YOUR WORLD.
                        </p>
                    </div>

                    <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
                        Discover
                        <span className="block bg-linear-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                            Your Rhythm.
                        </span>
                    </h1>

                    <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
                        Every track tells a story. Explore your collection,
                        find your vibe, and let the music take over.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                            <FiDisc className="text-cyan-400" size={18} />
                            <span className="text-xs font-bold tracking-wide text-slate-200">
                                GAANAVERSE
                            </span>
                        </div>
                        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                            <FiHeadphones className="text-violet-400" size={18} />
                            <span className="text-xs font-semibold text-slate-300">
                                Music for every mood
                            </span>
                        </div>
                    </div>
                </div>

                {/* Decorative Music Artwork */}
                <div className="pointer-events-none absolute -right-5 bottom-0 hidden h-full w-2/5 items-center justify-center lg:flex">
                    <div className="relative flex size-64 items-center justify-center">
                        <div className="absolute inset-0 rounded-full border border-cyan-400/10" />
                        <div className="absolute inset-5 rounded-full border border-violet-400/15" />
                        <div className="absolute inset-10 rounded-full border border-cyan-400/20" />
                        <div className="absolute size-44 rounded-full bg-linear-to-br from-cyan-400/20 to-violet-600/20 blur-2xl" />
                        <img
                            src={musicIcon}
                            alt=""
                            className="relative size-36 object-contain drop-shadow-[0_0_35px_rgba(34,211,238,0.3)]"
                        />
                        <span className="absolute right-3 top-12 size-3 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.9)]" />
                        <span className="absolute bottom-10 left-5 size-2 rounded-full bg-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.9)]" />
                    </div>
                </div>
            </motion.div>

            {/* Collection Heading */}
            <div className="relative mb-8 flex items-end justify-between gap-4">
                <div>
                    <p className="mb-2 text-[10px] font-bold tracking-[0.25em] text-cyan-400">
                        THE SOUND LIBRARY
                    </p>
                    <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                        Explore Tracks
                    </h2>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-400">
                    <span className="size-1.5 rounded-full bg-cyan-400" />
                    {music?.length || 0} TRACKS
                </div>
            </div>

            {/* Music Grid */}
            <div className="relative grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {music?.map((song, index) => (
                    <motion.div
                        key={song._id}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.45,
                            delay: Math.min(index * 0.06, 0.3),
                            ease: "easeOut"
                        }}
                        className="group min-w-0"
                    >
                        {/* Music Cover */}
                        <motion.button
                            type="button"
                            onClick={() => navigate(`/music/${song._id}`)}
                            aria-label={`Play ${song.title}`}
                            whileHover={{ y: -7 }}
                            whileTap={{ scale: 0.97 }}
                            className="relative flex aspect-square w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#10182A] shadow-xl shadow-black/30 transition-all duration-500 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-950/40"
                        >
                            {/* Layered Background */}
                            <div className="absolute inset-0 bg-linear-to-br from-[#1C3150] via-[#111B32] to-[#15102C]" />
                            <div className="absolute -right-16 -top-16 size-56 rounded-full bg-cyan-400/15 blur-[70px] transition-transform duration-700 group-hover:scale-125" />
                            <div className="absolute -bottom-16 -left-16 size-56 rounded-full bg-violet-500/15 blur-[70px] transition-transform duration-700 group-hover:scale-125" />
                            <div className="absolute inset-3 rounded-[1.4rem] border border-white/10" />

                            {/* Decorative Rings */}
                            <div className="absolute size-56 rounded-full border border-cyan-300/10 transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute size-44 rounded-full border border-violet-300/10" />

                            {/* Main Artwork */}
                            <motion.div
                                whileHover={{ scale: 1.08, rotate: 3 }}
                                transition={{ duration: 0.4 }}
                                className="relative flex size-32 items-center justify-center rounded-4xl border border-white/15 bg-slate-950/70 p-5 shadow-[0_15px_60px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:size-36"
                            >
                                <img
                                    src={musicIcon}
                                    alt="GaanaVerse"
                                    className="size-full object-contain drop-shadow-[0_0_18px_rgba(34,211,238,0.25)]"
                                />
                            </motion.div>

                            {/* Branding */}
                            <div className="absolute bottom-5 left-5 flex items-center gap-2.5">
                                <div className="flex size-8 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
                                    <FiDisc size={16} />
                                </div>
                                <div className="text-left">
                                    <p className="text-[10px] font-black tracking-[0.2em] text-white">
                                        GAANAVERSE
                                    </p>
                                    <p className="mt-0.5 text-[8px] font-semibold tracking-[0.15em] text-slate-400">
                                        MUSIC EXPERIENCE
                                    </p>
                                </div>
                            </div>

                            {/* Play Button */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.6 }}
                                whileHover={{ opacity: 1, scale: 1 }}
                                className="absolute bottom-5 right-5 flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-300 to-cyan-500 text-slate-950 shadow-[0_5px_25px_rgba(34,211,238,0.35)] transition-all duration-300 group-hover:rounded-full group-hover:shadow-[0_5px_35px_rgba(34,211,238,0.5)]"
                            >
                                <FaPlay size={14} />
                            </motion.div>

                            {/* Top Accent */}
                            <div className="absolute left-1/2 top-0 h-0.5 w-1/3 -translate-x-1/2 bg-linear-to-r from-transparent via-cyan-300 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        </motion.button>

                        {/* Song Details */}
                        <div className="mt-5 flex min-w-0 items-center justify-between gap-3 px-1">
                            <div className="min-w-0">
                                <h2
                                    title={song.title}
                                    className="truncate text-base font-extrabold text-slate-100 transition-colors duration-300 group-hover:text-cyan-300 sm:text-lg"
                                >
                                    {song.title}
                                </h2>
                                <p className="mt-2 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-slate-500">
                                    <span className="size-1.5 rounded-full bg-linear-to-r from-cyan-400 to-violet-400" />
                                    AUDIO TRACK
                                </p>
                            </div>

                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-cyan-300 opacity-0 transition-all duration-300 group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10 group-hover:opacity-100">
                                <FiDisc size={16} />
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Empty State */}
            {(!music || music.length === 0) && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative flex min-h-[45vh] flex-col items-center justify-center overflow-hidden rounded-4xl border border-white/10 bg-linear-to-br from-slate-900 to-[#11102B] px-5 text-center"
                >
                    <div className="absolute size-64 rounded-full bg-cyan-500/10 blur-[90px]" />

                    <div className="relative mb-7 flex size-28 items-center justify-center rounded-4xl border border-cyan-300/20 bg-slate-950/70 p-6 shadow-[0_0_50px_rgba(34,211,238,0.1)]">
                        <img
                            src={musicIcon}
                            alt="GaanaVerse"
                            className="size-full object-contain"
                        />
                    </div>

                    <p className="relative mb-3 text-[10px] font-black tracking-[0.3em] text-cyan-400">
                        THE NEXT TRACK IS WAITING
                    </p>

                    <h2 className="relative text-2xl font-black tracking-tight text-white sm:text-3xl">
                        Your sound journey starts here
                    </h2>

                    <p className="relative mt-3 max-w-sm text-sm leading-7 text-slate-400">
                        No tracks are available right now. Your next favourite
                        sound could be just around the corner.
                    </p>
                </motion.div>
            )}
        </div>
    );
};

export default Music