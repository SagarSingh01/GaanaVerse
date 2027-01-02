import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useFetch from "../../Custom Hooks/useFetch";
import {
    FiDisc,
    FiHeadphones,
    FiMusic,
    FiPlay,
    FiPause,
    FiVolume2,
    FiVolumeX,
    FiRadio,
    FiSkipBack,
    FiSkipForward
} from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import MusicError from "./MusicError";
import musicIcon from "../../assets/icon.png";

const meterBars = Array.from({ length: 16 }, (_, index) => ({
    id: index,
    height: `${30 + ((index * 19) % 70)}%`,
    delay: (index % 8) * 0.06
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
    const shouldReduceMotion = useReducedMotion();

    const audioRef = useRef(null);
    const progressFillRef = useRef(null);
    const progressInputRef = useRef(null);
    const lastTimeUpdateRef = useRef(0);

    const [isPlaying, setIsPlaying] = useState(false);
    const [isBuffering, setIsBuffering] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.8);
    const [previousVolume, setPreviousVolume] = useState(0.8);
    const [audioError, setAudioError] = useState(false);
    const [autoplayBlocked, setAutoplayBlocked] = useState(false);

    const tracks = Array.isArray(music) ? music : [];
    const currentIndex = tracks.findIndex((item) => item._id === id);
    const song = currentIndex !== -1 ? tracks[currentIndex] : null;

    const hasPrevious = currentIndex > 0;
    const hasNext = currentIndex !== -1 && currentIndex < tracks.length - 1;

    const progress = duration > 0
        ? Math.min((currentTime / duration) * 100, 100)
        : 0;

    // TRACK NAVIGATION
    const handlePreviousTrack = () => {
        if (!hasPrevious) return;

        navigate(`/music/${tracks[currentIndex - 1]._id}`);
    };

    const handleNextTrack = () => {
        if (!hasNext) return;

        navigate(`/music/${tracks[currentIndex + 1]._id}`);
    };

    // LOAD SELECTED SONG
    useEffect(() => {
        const audio = audioRef.current;

        if (!audio || !song?.uri) return;

        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setAudioError(false);
        setAutoplayBlocked(false);
        setIsBuffering(true);

        lastTimeUpdateRef.current = 0;

        if (progressFillRef.current) {
            progressFillRef.current.style.width = "0%";
        }

        if (progressInputRef.current) {
            progressInputRef.current.value = "0";
        }

        audio.volume = volume;
        audio.load();

        audio.play().catch(() => {
            setIsPlaying(false);
            setIsBuffering(false);
            setAutoplayBlocked(true);
        });

        return () => {
            audio.pause();
        };
    }, [id, song?.uri]);

    // UPDATE VOLUME
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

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

    // UPDATE PLAYBACK PROGRESS WITHOUT FREQUENT RE-RENDERS
    const handleTimeUpdate = (event) => {
        const audio = event.currentTarget;
        const time = audio.currentTime;

        const percentage = audio.duration > 0
            ? Math.min((time / audio.duration) * 100, 100)
            : 0;

        if (progressFillRef.current) {
            progressFillRef.current.style.width = `${percentage}%`;
        }

        if (progressInputRef.current) {
            progressInputRef.current.value = String(time);
        }

        // Update React state only once per second.
        if (
            time - lastTimeUpdateRef.current >= 1 ||
            time < lastTimeUpdateRef.current
        ) {
            setCurrentTime(time);
            lastTimeUpdateRef.current = time;
        }
    };

    // SEEK TRACK
    const handleSeek = (value) => {
        const audio = audioRef.current;

        if (!audio || !Number.isFinite(audio.duration)) return;

        const time = Number(value);

        audio.currentTime = time;
        lastTimeUpdateRef.current = time;
        setCurrentTime(time);

        if (progressFillRef.current) {
            progressFillRef.current.style.width =
                `${(time / audio.duration) * 100}%`;
        }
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

    if (loading) return (
        <div className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-4">
            <div className="size-10 animate-spin rounded-full border-4 border-cyan-400/20 border-t-cyan-400" />
            <p className="text-sm font-medium text-slate-400">
                Loading music...
            </p>
        </div>

    );
    if (error) return <MusicError />;

    if (!song) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#070B16] px-5 text-center text-white">
                <div className="mb-6 flex size-24 items-center justify-center rounded-3xl border border-cyan-400/15 bg-linear-to-br from-cyan-400/10 to-violet-500/10">
                    <FiMusic className="text-4xl text-cyan-400" />
                </div>

                <h2 className="text-2xl font-black">
                    Track not found
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
                    This track may have been removed or is currently unavailable.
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
        <main className="relative flex min-h-screen items-center overflow-hidden bg-[#060914] px-4 py-8 text-white sm:px-8 lg:py-12">

            {/* BACKGROUND LIGHTS */}
            <div className="pointer-events-none absolute -left-48 -top-32 size-125 rounded-full bg-cyan-500/10 blur-[120px]" />
            <div className="pointer-events-none absolute -right-48 bottom-0 size-125 rounded-full bg-violet-600/10 blur-[120px]" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 size-100 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[120px]" />

            <div className="relative mx-auto w-full max-w-5xl">

                {/* HEADER */}
                <header className="mb-8 flex items-center justify-between sm:mb-10">
                    <div className="flex items-center gap-2 text-xs font-black tracking-[0.2em] text-zinc-500">
                        <FiDisc className="text-cyan-400" />
                        GAANAVERSE
                    </div>
                </header>

                {/* PLAYER */}
                <motion.section
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="overflow-hidden rounded-4xl border border-white/10 bg-linear-to-br from-[#111A2D] via-[#0B1222] to-[#080D19] shadow-2xl shadow-black/50"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">

                        {/* ARTWORK */}
                        <div className="relative flex min-h-90 flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[#14243D] via-[#10172D] to-[#090D1B] px-7 py-14 sm:min-h-110 sm:px-12">

                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),transparent_55%)]" />

                            <div className="absolute left-7 top-7 flex items-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-500">
                                <FiRadio className="text-cyan-400" />
                                SOUND IN MOTION
                            </div>

                            {/* ORBITAL ARTWORK */}
                            <div className="relative flex aspect-square w-full max-w-80 items-center justify-center">

                                <div className="absolute inset-0 rounded-full border border-cyan-300/15 shadow-[0_0_40px_rgba(34,211,238,0.04)]" />
                                <div className="absolute inset-[7%] rounded-full border border-dashed border-cyan-300/20" />
                                <div className="absolute inset-[15%] rounded-full border border-white/10" />
                                <div className="absolute inset-[22%] rounded-full border border-violet-400/10" />

                                <motion.div
                                    animate={
                                        shouldReduceMotion || !isPlaying
                                            ? { rotate: 0 }
                                            : { rotate: 360 }
                                    }
                                    transition={
                                        isPlaying && !shouldReduceMotion
                                            ? { duration: 30, repeat: Infinity, ease: "linear" }
                                            : { duration: 0.4 }
                                    }
                                    className="relative flex size-[65%] items-center justify-center rounded-full border border-cyan-300/25 bg-linear-to-br from-[#1B2B48] via-[#0C1428] to-[#111B32] p-7 shadow-2xl shadow-cyan-500/15 sm:p-9"
                                >
                                    <div className="absolute inset-3 rounded-full border border-white/10" />
                                    <div className="absolute inset-5 rounded-full border border-cyan-300/10" />

                                    <img
                                        src={musicIcon}
                                        alt="GaanaVerse artwork"
                                        className="relative size-full object-contain drop-shadow-[0_0_25px_rgba(34,211,238,0.25)]"
                                    />
                                </motion.div>

                                {!shouldReduceMotion && (
                                    <motion.span
                                        animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                                        transition={{
                                            duration: 18,
                                            repeat: isPlaying ? Infinity : 0,
                                            ease: "linear"
                                        }}
                                        className="absolute inset-0"
                                    >
                                        <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
                                    </motion.span>
                                )}
                            </div>

                            {/* SOUND VISUALIZER */}
                            <div className="mt-10 flex h-12 items-end justify-center gap-1" aria-hidden="true">
                                {meterBars.map((bar) => (
                                    <motion.span
                                        key={bar.id}
                                        initial={false}
                                        animate={
                                            isPlaying && !shouldReduceMotion
                                                ? { scaleY: [0.35, 1, 0.5, 0.85, 0.35] }
                                                : { scaleY: 0.15 }
                                        }
                                        transition={{
                                            duration: 1.2 + (bar.id % 5) * 0.12,
                                            delay: bar.delay,
                                            repeat: isPlaying && !shouldReduceMotion ? Infinity : 0,
                                            ease: "easeInOut"
                                        }}
                                        style={{
                                            height: bar.height,
                                            transformOrigin: "bottom"
                                        }}
                                        className="w-1 rounded-full bg-linear-to-t from-blue-600 via-cyan-400 to-white/80 sm:w-1.5"
                                    />
                                ))}
                            </div>

                            <div className="absolute bottom-7 left-7 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-zinc-500">
                                <span className="size-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                                YOUR MUSIC UNIVERSE
                            </div>

                            <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-[10px] font-black tracking-widest text-zinc-300">
                                <span
                                    className={`size-1.5 rounded-full ${isBuffering
                                        ? "animate-pulse bg-amber-400"
                                        : isPlaying
                                            ? "animate-pulse bg-cyan-400"
                                            : "bg-zinc-500"
                                        }`}
                                />
                                {isBuffering ? "BUFFERING" : isPlaying ? "PLAYING" : "PAUSED"}
                            </div>
                        </div>

                        {/* CONTROL PANEL */}
                        <div className="flex min-w-0 flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-12">

                            <div className="mb-8">
                                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/5 px-3 py-2 text-[10px] font-black tracking-[0.2em] text-cyan-300">
                                    <FiHeadphones size={14} />
                                    NOW PLAYING
                                </div>

                                <h1 className="wrap-break-word bg-linear-to-r from-white via-cyan-100 to-zinc-400 bg-clip-text text-3xl font-black leading-tight tracking-tight text-transparent sm:text-4xl lg:text-[2.7rem]">
                                    {song.title}
                                </h1>

                                <div className="mt-5 flex items-center gap-3">
                                    <div className="flex size-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-linear-to-br from-cyan-400/15 to-violet-500/10 text-cyan-300">
                                        <FiMusic size={20} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-[10px] font-bold tracking-widest text-zinc-500">
                                            ARTIST
                                        </p>
                                        <p className="mt-1 truncate text-sm font-semibold text-zinc-200">
                                            {song.artist?.username || "Unknown Artist"}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* AUDIO */}
                            <audio
                                ref={audioRef}
                                key={song._id}
                                src={song.uri}
                                preload="auto"
                                onTimeUpdate={handleTimeUpdate}
                                onLoadedMetadata={(event) => {
                                    setDuration(event.currentTarget.duration);
                                    setCurrentTime(event.currentTarget.currentTime);
                                }}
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
                                    setCurrentTime(duration);

                                    if (hasNext) {
                                        handleNextTrack();
                                    }
                                }}
                                onError={() => {
                                    setAudioError(true);
                                    setIsPlaying(false);
                                    setIsBuffering(false);
                                }}
                            />

                            {/* PROGRESS METER */}
                            <div className="mb-8 rounded-2xl border border-white/5 bg-white/2.5 p-4">

                                <div className="mb-4 flex items-center justify-between">
                                    <div>
                                        <p className="text-[10px] font-black tracking-[0.18em] text-zinc-500">
                                            TRACK PROGRESS
                                        </p>

                                        <p className="mt-1 text-xs font-semibold text-zinc-300">
                                            {formatTime(currentTime)}
                                            <span className="mx-1.5 text-zinc-600">/</span>
                                            <span className="text-zinc-500">
                                                {formatTime(duration)}
                                            </span>
                                        </p>
                                    </div>

                                    <span className="rounded-lg border border-cyan-400/15 bg-cyan-400/10 px-2.5 py-1.5 text-xs font-black tabular-nums text-cyan-300">
                                        {Math.round(progress)}%
                                    </span>
                                </div>

                                <div className="relative flex h-3 items-center">
                                    <div className="absolute h-1.5 w-full overflow-hidden rounded-full bg-slate-700/80">
                                        <div
                                            ref={progressFillRef}
                                            className="h-full rounded-full bg-linear-to-r from-blue-500 via-cyan-400 to-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.55)]"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>

                                    <input
                                        ref={progressInputRef}
                                        type="range"
                                        min="0"
                                        max={duration || 0}
                                        step="0.1"
                                        value={Math.min(currentTime, duration || 0)}
                                        onChange={(event) => handleSeek(event.target.value)}
                                        aria-label="Song progress"
                                        className="relative z-10 h-3 w-full cursor-pointer appearance-none bg-transparent accent-cyan-400"
                                    />
                                </div>
                            </div>

                            {/* PLAYBACK CONTROLS */}
                            <div className="mb-8 flex items-center justify-center gap-8">

                                <motion.button
                                    whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                                    onClick={handlePreviousTrack}
                                    disabled={!hasPrevious}
                                    aria-label="Previous track"
                                    title="Previous track"
                                    className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-zinc-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:bg-white/5 disabled:hover:text-zinc-300"
                                >
                                    <FiSkipBack />
                                </motion.button>

                                <motion.button
                                    whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
                                    onClick={togglePlayback}
                                    disabled={audioError}
                                    aria-label={isPlaying ? "Pause music" : "Play music"}
                                    className="group relative flex size-20 cursor-pointer items-center justify-center rounded-full bg-linear-to-br from-cyan-300 via-cyan-400 to-blue-500 text-3xl text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.2)] transition hover:scale-105 hover:shadow-[0_0_45px_rgba(34,211,238,0.35)] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <span className="absolute inset-1 rounded-full border border-white/30" />
                                    {isPlaying ? <FiPause /> : <FiPlay className="ml-1" />}
                                </motion.button>

                                <motion.button
                                    whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                                    onClick={handleNextTrack}
                                    disabled={!hasNext}
                                    aria-label="Next track"
                                    title="Next track"
                                    className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-zinc-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:bg-white/5 disabled:hover:text-zinc-300"
                                >
                                    <FiSkipForward />
                                </motion.button>
                            </div>

                            {/* AUTOPLAY NOTICE */}
                            {autoplayBlocked && !audioError && (
                                <button
                                    onClick={togglePlayback}
                                    className="mb-5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
                                >
                                    <FiPlay size={15} />
                                    Tap to start playback
                                </button>
                            )}

                            {/* AUDIO ERROR */}
                            {audioError && (
                                <p className="mb-5 rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-300">
                                    This audio file could not be loaded. Please try again later.
                                </p>
                            )}

                            {/* VOLUME CONTROL */}
                            <div className="rounded-2xl border border-white/5 bg-white/2.5 p-4">

                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={toggleMute}
                                            aria-label={volume === 0 ? "Unmute" : "Mute"}
                                            className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300 transition hover:bg-cyan-400/20"
                                        >
                                            {volume === 0 ? (
                                                <FiVolumeX size={16} />
                                            ) : (
                                                <FiVolume2 size={16} />
                                            )}
                                        </button>

                                        <div>
                                            <p className="text-[10px] font-black tracking-[0.15em] text-zinc-400">
                                                SOUND LEVEL
                                            </p>
                                            <p className="mt-0.5 text-[10px] text-zinc-600">
                                                Volume control
                                            </p>
                                        </div>
                                    </div>

                                    <span className="text-sm font-black tabular-nums text-cyan-300">
                                        {Math.round(volume * 100)}%
                                    </span>
                                </div>

                                <div className="relative flex h-3 items-center">
                                    <div className="absolute h-1.5 w-full overflow-hidden rounded-full bg-slate-700/80">
                                        <div
                                            className="h-full rounded-full bg-linear-to-r from-blue-500 to-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.4)]"
                                            style={{ width: `${volume * 100}%` }}
                                        />
                                    </div>

                                    <input
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.01"
                                        value={volume}
                                        onChange={(event) => changeVolume(event.target.value)}
                                        aria-label="Volume"
                                        className="relative z-10 h-3 w-full cursor-pointer appearance-none bg-transparent accent-cyan-400"
                                    />
                                </div>

                                <div className="mt-3 flex items-center justify-between text-[9px] font-bold tracking-widest text-zinc-600">
                                    <span>MUTE</span>
                                    <span>MAXIMUM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* FOOTER */}
                <footer className="mt-8 flex items-center justify-center gap-2 text-[10px] font-black tracking-[0.25em] text-zinc-600">
                    <FiDisc className="text-cyan-500" />
                    MUSIC BEYOND BOUNDARIES
                </footer>
            </div>
        </main>
    );
};

export default MusicPlayer