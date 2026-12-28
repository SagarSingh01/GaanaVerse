import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useFetch from "../../Custom Hooks/useFetch";
import {
    FiArrowLeft,
    FiDisc,
    FiHeadphones,
    FiMusic,
    FiPlay,
    FiPause,
    FiVolume2,
    FiVolumeX,
    FiSkipBack,
    FiSkipForward
} from "react-icons/fi";
import { motion } from "framer-motion";
import MusicSkeleton from "./MusicSkeleton";
import MusicError from "./MusicError";
import musicIcon from "../../assets/icon.png";

const meterBars = Array.from({ length: 24 }, (_, index) => ({
    id: index,
    heights: [
        `${20 + ((index * 17) % 65)}%`,
        `${30 + ((index * 29) % 70)}%`,
        `${15 + ((index * 11) % 60)}%`
    ]
}));

const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    return `${Math.floor(time / 60)}:${Math.floor(time % 60)
        .toString()
        .padStart(2, "0")}`;
};

const MusicPlayer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [music, loading, error] = useFetch("/api/music");

    const audioRef = useRef(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const [isBuffering, setIsBuffering] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.8);
    const [previousVolume, setPreviousVolume] = useState(0.8);
    const [audioError, setAudioError] = useState(false);
    const [autoplayBlocked, setAutoplayBlocked] = useState(false);

    const song = music?.find((item) => item._id === id);
    const currentIndex = music?.findIndex((item) => item._id === id) ?? -1;

    const hasPrevious = currentIndex > 0;
    const hasNext = currentIndex >= 0 && currentIndex < (music?.length ?? 0) - 1;

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    // PLAY SELECTED SONG
    useEffect(() => {
        const audio = audioRef.current;

        if (!audio || !song?.uri) return;

        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setAudioError(false);
        setAutoplayBlocked(false);
        setIsBuffering(true);

        audio.volume = volume;
        audio.load();

        audio.play().catch(() => {
            setIsPlaying(false);
            setIsBuffering(false);
            setAutoplayBlocked(true);
        });

        return () => audio.pause();
    }, [id, song?.uri]);

    // UPDATE VOLUME
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    // PREVIOUS SONG
    const handlePrevious = () => {
        if (!hasPrevious) return;

        navigate(`/music/${music[currentIndex - 1]._id}`);
    };

    // NEXT SONG
    const handleNext = () => {
        if (!hasNext) return;
        navigate(`/music/${music[currentIndex + 1]._id}`);
    };

    // PLAY / PAUSE
    const togglePlayback = async () => {
        const audio = audioRef.current;

        if (!audio || audioError) return;

        if (audio.paused) {
            try {
                setAutoplayBlocked(false);
                await audio.play();
            } catch {
                setIsPlaying(false);
                setAutoplayBlocked(true);
            }
        } else {
            audio.pause();
        }
    };

    // SEEK SONG
    const handleSeek = (value) => {
        const audio = audioRef.current;

        if (!audio || !Number.isFinite(audio.duration)) return;

        const time = Number(value);
        audio.currentTime = time;
        setCurrentTime(time);
    };

    // MUTE / UNMUTE
    const toggleMute = () => {
        if (volume === 0) {
            setVolume(previousVolume || 0.8);
        } else {
            setPreviousVolume(volume);
            setVolume(0);
        }
    };

    // CHANGE VOLUME
    const changeVolume = (value) => {
        const nextVolume = Number(value);

        setVolume(nextVolume);

        if (nextVolume > 0) {
            setPreviousVolume(nextVolume);
        }
    };

    if (loading) return <MusicSkeleton />;
    if (error) return <MusicError />;

    if (!song) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-5 text-center text-white">
                <div className="mb-6 flex size-24 items-center justify-center rounded-3xl border border-white/10 bg-slate-900">
                    <FiMusic className="text-4xl text-cyan-400" />
                </div>

                <h2 className="text-2xl font-black">Song not found</h2>

                <p className="mt-2 max-w-sm text-sm text-zinc-500">
                    This track may have been removed or is unavailable.
                </p>

                <button
                    onClick={() => navigate("/")}
                    className="mt-7 cursor-pointer rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
                >
                    Back to music
                </button>
            </div>
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-6 text-white sm:px-8 sm:py-10">
            {/* AMBIENT BACKGROUND */}
            <div className="pointer-events-none absolute -left-40 top-20 size-96 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-0 size-96 rounded-full bg-blue-600/10 blur-3xl" />

            <div className="relative mx-auto max-w-6xl">

                {/* HEADER */}
                <header className="mb-8 flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="group flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-zinc-400 transition hover:border-cyan-400/30 hover:text-cyan-300"
                    >
                        <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
                        Back
                    </button>
                </header>

                {/* MAIN PLAYER */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* ARTWORK */}
                        <div className="relative flex min-h-80 flex-col items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-950 p-8 sm:min-h-96">

                            <div className="absolute inset-0 bg-slate-900/20" />

                            {/* ARTWORK ORBIT */}
                            <div className="relative flex aspect-square w-full max-w-80 items-center justify-center">

                                <div className="absolute inset-0 rounded-full border border-cyan-400/10" />

                                <div className="absolute inset-[8%] rounded-full border border-dashed border-cyan-400/20" />

                                <div className="absolute inset-[17%] rounded-full border border-white/10" />

                                <motion.div
                                    animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                                    transition={
                                        isPlaying
                                            ? { duration: 24, repeat: Infinity, ease: "linear" }
                                            : { duration: 0.5 }
                                    }
                                    className="relative flex size-[58%] items-center justify-center rounded-full border border-cyan-300/20 bg-slate-950 p-8 shadow-2xl shadow-cyan-500/10"
                                >
                                    <div className="absolute inset-3 rounded-full border border-white/5" />

                                    <img
                                        src={musicIcon}
                                        alt="GaanaVerse artwork"
                                        className="relative size-full object-contain"
                                    />
                                </motion.div>

                                {/* ORBITING DOT */}
                                <motion.span
                                    animate={{ rotate: 360 }}
                                    transition={{
                                        duration: 16,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    className="absolute inset-0"
                                >
                                    <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
                                </motion.span>
                            </div>

                            {/* LIVE AUDIO METER */}
                            <div className="absolute bottom-16 left-1/2 flex h-12 w-full max-w-64 -translate-x-1/2 items-end justify-center gap-1">
                                {meterBars.map((bar) => (
                                    <motion.span
                                        key={bar.id}
                                        animate={{
                                            height: isPlaying ? bar.heights : "15%"
                                        }}
                                        transition={{
                                            duration: 0.55 + (bar.id % 5) * 0.1,
                                            repeat: isPlaying ? Infinity : 0,
                                            repeatType: "mirror",
                                            ease: "easeInOut"
                                        }}
                                        className="w-1 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400/30 sm:w-1.5"
                                    />
                                ))}
                            </div>

                            <div className="absolute bottom-6 left-6 flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-500">
                                <FiDisc className="text-cyan-400" />
                                YOUR MUSIC UNIVERSE
                            </div>

                            {/* PLAYBACK STATUS */}
                            <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-2 text-xs font-bold tracking-wider text-zinc-300">
                                <span
                                    className={`size-2 rounded-full ${isBuffering
                                            ? "animate-pulse bg-amber-400"
                                            : isPlaying
                                                ? "animate-pulse bg-cyan-400"
                                                : "bg-zinc-500"
                                        }`}
                                />

                                {isBuffering ? "LOADING" : isPlaying ? "LIVE" : "READY"}
                            </div>
                        </div>

                        {/* PLAYER CONTROLS */}
                        <div className="flex min-w-0 flex-col justify-center p-5 sm:p-9 lg:p-12">

                            {/* SONG INFORMATION */}
                            <div className="mb-7">
                                <div className="mb-5 flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-400">
                                    <FiHeadphones size={16} />
                                    NOW PLAYING
                                </div>

                                <h1 className="wrap-break-word text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                                    {song.title}
                                </h1>
                            </div>

                            {/* ARTIST INFORMATION */}
                            <div className="mb-8 flex items-center gap-3 border-y border-white/10 py-4">
                                <div className="flex size-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                                    <FiMusic size={20} />
                                </div>

                                <div>
                                    <p className="text-xs font-bold tracking-wider text-zinc-500">
                                        ARTIST
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-zinc-200">
                                        {song.artist?.username || "Unknown Artist"}
                                    </p>
                                </div>
                            </div>

                            {/* AUDIO ELEMENT */}
                            <audio
                                ref={audioRef}
                                key={song._id}
                                src={song.uri}
                                preload="auto"
                                onTimeUpdate={(event) =>
                                    setCurrentTime(event.currentTarget.currentTime)
                                }
                                onLoadedMetadata={(event) =>
                                    setDuration(event.currentTarget.duration)
                                }
                                onCanPlay={() => setIsBuffering(false)}
                                onWaiting={() => setIsBuffering(true)}
                                onPlaying={() => {
                                    setIsPlaying(true);
                                    setIsBuffering(false);
                                    setAutoplayBlocked(false);
                                }}
                                onPause={() => setIsPlaying(false)}
                                onEnded={() => {
                                    setIsPlaying(false);
                                    handleNext();
                                }}
                                onError={() => {
                                    setAudioError(true);
                                    setIsPlaying(false);
                                    setIsBuffering(false);
                                }}
                            />

                            {/* PROGRESS BAR */}
                            <div className="mb-7">
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-xs font-bold tracking-widest text-zinc-500">
                                        TRACK PROGRESS
                                    </span>

                                    <span className="text-xs font-semibold text-cyan-400">
                                        {Math.round(progress)}%
                                    </span>
                                </div>

                                <input
                                    type="range"
                                    min="0"
                                    max={duration || 0}
                                    step="0.1"
                                    value={Math.min(currentTime, duration || 0)}
                                    onChange={(event) => handleSeek(event.target.value)}
                                    aria-label="Song progress"
                                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-cyan-400"
                                />

                                <div className="mt-3 flex justify-between text-xs font-medium tabular-nums text-zinc-500">
                                    <span>{formatTime(currentTime)}</span>
                                    <span>{formatTime(duration)}</span>
                                </div>
                            </div>

                            {/* PLAYBACK BUTTONS */}
                            <div className="mb-8 flex items-center justify-center gap-9">

                                <button
                                    onClick={handlePrevious}
                                    disabled={!hasPrevious}
                                    aria-label="Previous song"
                                    title="Previous song"
                                    className="cursor-pointer text-2xl text-zinc-400 transition hover:scale-110 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
                                >
                                    <FiSkipBack />
                                </button>

                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={togglePlayback}
                                    disabled={audioError}
                                    aria-label={isPlaying ? "Pause music" : "Play music"}
                                    className="flex size-16 cursor-pointer items-center justify-center rounded-full bg-cyan-400 text-3xl text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:scale-105 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isPlaying ? <FiPause /> : <FiPlay className="ml-1" />}
                                </motion.button>

                                <button
                                    onClick={handleNext}
                                    disabled={!hasNext}
                                    aria-label="Next song"
                                    title="Next song"
                                    className="cursor-pointer text-2xl text-zinc-400 transition hover:scale-110 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
                                >
                                    <FiSkipForward />
                                </button>
                            </div>

                            {/* AUTOPLAY NOTICE */}
                            {autoplayBlocked && !audioError && (
                                <button
                                    onClick={togglePlayback}
                                    className="mb-5 cursor-pointer rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
                                >
                                    <FiPlay className="mr-2 inline" />
                                    Tap to start playback
                                </button>
                            )}

                            {/* AUDIO ERROR */}
                            {audioError && (
                                <p className="mb-5 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-300">
                                    This audio file could not be loaded. Please try another track.
                                </p>
                            )}

                            {/* VOLUME CONTROL */}
                            <div className="flex items-center gap-3 border-t border-white/10 pt-5">
                                <button
                                    onClick={toggleMute}
                                    aria-label={volume === 0 ? "Unmute" : "Mute"}
                                    className="cursor-pointer text-zinc-400 transition hover:text-cyan-400"
                                >
                                    {volume === 0
                                        ? <FiVolumeX size={19} />
                                        : <FiVolume2 size={19} />
                                    }
                                </button>

                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={volume}
                                    onChange={(event) => changeVolume(event.target.value)}
                                    aria-label="Volume"
                                    className="h-1 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-cyan-400"
                                />

                                <span className="w-10 text-right text-xs tabular-nums text-zinc-500">
                                    {Math.round(volume * 100)}%
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* FOOTER */}
                <footer className="mt-8 flex items-center justify-center gap-2 text-xs font-bold tracking-widest text-zinc-600">
                    <FiDisc className="text-cyan-500" />
                    GAANAVERSE MUSIC EXPERIENCE
                </footer>
            </div>
        </main>
    );
};

export default MusicPlayer