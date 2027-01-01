import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiMusic, FiPlay, FiPause, FiSkipBack, FiSkipForward, FiVolume2, FiVolumeX, FiHeadphones, FiAlertCircle, FiLoader, FiRepeat } from "react-icons/fi";
import useAuth from "../../Context Api/AuthContext";
import useFetch from "../../Custom Hooks/useFetch";
import musicIcon from "../../assets/icon.png";

const formatTime = (time) => {
    if (!Number.isFinite(time) || time < 0) return "0:00";
    return `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;
};

function TrackPlayer() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, loading: authLoading } = useAuth();
    const audioRef = useRef(null);
    const [music, loading, error] = useFetch("/api/music");
    const [isPlaying, setIsPlaying] = useState(false);
    const [isBuffering, setIsBuffering] = useState(false);
    const [autoplayBlocked, setAutoplayBlocked] = useState(false);
    const [audioError, setAudioError] = useState("");
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.8);
    const [previousVolume, setPreviousVolume] = useState(0.8);
    const [repeat, setRepeat] = useState(false);

    const tracks = Array.isArray(music) ? music.filter(song => String(song.artist?._id) === String(user?.id)) : [];
    const track = tracks.find(song => song._id === id);
    const index = tracks.findIndex(song => song._id === id);

    const changeTrack = useCallback((nextIndex) => {
        if (nextIndex < 0 || nextIndex >= tracks.length) return;
        navigate(`/artist/tracks/${tracks[nextIndex]._id}`);
    }, [navigate, tracks]);

    const playAudio = useCallback(async () => {
        const audio = audioRef.current;
        if (!audio || !track?.uri) return;
        try {
            setAudioError("");
            setAutoplayBlocked(false);
            await audio.play();
        } catch (err) {
            setIsPlaying(false);
            if (err.name === "NotAllowedError") {
                setAutoplayBlocked(true);
            } else if (err.name !== "AbortError") {
                setAudioError("Unable to play this track. Please try again.");
            }
        }
    }, [track?.uri]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !track?.uri) return;

        let cancelled = false;
        audio.pause();
        audio.currentTime = 0;
        audio.load();
        setIsPlaying(false);
        setIsBuffering(true);
        setCurrentTime(0);
        setDuration(0);
        setAudioError("");
        setAutoplayBlocked(false);

        const startPlayback = async () => {
            try {
                await audio.play();
                if (!cancelled) setAutoplayBlocked(false);
            } catch (err) {
                if (cancelled) return;
                setIsPlaying(false);
                if (err.name === "NotAllowedError") {
                    setAutoplayBlocked(true);
                } else if (err.name !== "AbortError") {
                    setAudioError("Unable to play this track. Please try again.");
                }
            }
        };

        startPlayback();

        return () => {
            cancelled = true;
            audio.pause();
        };
    }, [id, track?.uri]);

    useEffect(() => {
        if (audioRef.current) audioRef.current.volume = volume;
    }, [volume]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (["INPUT", "TEXTAREA"].includes(e.target.tagName) || e.target.isContentEditable) return;
            if (e.code === "Space") {
                e.preventDefault();
                if (audioRef.current?.paused) playAudio();
                else audioRef.current?.pause();
            }
            if (e.code === "ArrowRight" && audioRef.current) audioRef.current.currentTime = Math.min(audioRef.current.currentTime + 5, duration || 0);
            if (e.code === "ArrowLeft" && audioRef.current) audioRef.current.currentTime = Math.max(audioRef.current.currentTime - 5, 0);
            if (e.key.toLowerCase() === "m") setVolume(current => current > 0 ? 0 : previousVolume || 0.8);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [duration, playAudio, previousVolume]);

    useEffect(() => {
        return () => audioRef.current?.pause();
    }, []);

    const togglePlayback = () => {
        if (audioRef.current?.paused) playAudio();
        else audioRef.current?.pause();
    };

    const toggleMute = () => {
        if (volume > 0) {
            setPreviousVolume(volume);
            setVolume(0);
        } else {
            setVolume(previousVolume || 0.8);
        }
    };

    const handleSeek = (e) => {
        const audio = audioRef.current;
        if (!audio || !duration) return;
        const time = Number(e.target.value);
        audio.currentTime = time;
        setCurrentTime(time);
    };

    const handleTrackEnd = () => {
        if (repeat) {
            const audio = audioRef.current;
            if (audio) {
                audio.currentTime = 0;
                playAudio();
            }
            return;
        }
        if (index < tracks.length - 1) {
            changeTrack(index + 1);
        } else {
            setIsPlaying(false);
            setCurrentTime(0);
        }
    };

    if (authLoading || loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#080914]">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-11 w-11 animate-spin rounded-full border-2 border-fuchsia-400/20 border-t-fuchsia-400" />
                    <p className="text-sm font-medium text-slate-400">Preparing your music...</p>
                </div>
            </main>
        );
    }

    if (error || !user || !track) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#080914] px-5 text-center text-white">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-fuchsia-400/20 bg-fuchsia-500/10">
                    <FiMusic className="text-4xl text-fuchsia-400" />
                </div>
                <h2 className="text-2xl font-bold">Track unavailable</h2>
                <p className="max-w-sm text-sm leading-6 text-slate-400">This track could not be found in your music library.</p>
                <button onClick={() => navigate("/artist/tracks")} className="mt-2 flex cursor-pointer items-center gap-2 rounded-xl bg-fuchsia-500 px-5 py-3 text-sm font-bold transition hover:bg-fuchsia-400">
                    <FiArrowLeft size={16} />
                    Back to My Tracks
                </button>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#080914] px-4 py-7 text-white sm:px-6 lg:py-10">
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-3xl" />

            <div className="relative mx-auto max-w-6xl">
                <header className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                        <span className={`h-2 w-2 rounded-full ${isPlaying ? "animate-pulse bg-emerald-400" : "bg-slate-500"}`} />
                        <span className="text-[10px] font-bold tracking-widest text-slate-400">{isPlaying ? "PLAYING" : "PLAYER"}</span>
                    </div>
                </header>

                <motion.section key={track._id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#111322]/90 shadow-2xl shadow-black/30">
                    <div className="grid lg:grid-cols-2">
                        <div className="relative flex min-h-96 flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[#292044] via-[#19172F] to-[#101525] p-8 sm:min-h-125 sm:p-12">
                            <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />
                            <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-fuchsia-500/15 blur-3xl" />
                            <div className="relative mb-8 flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2">
                                <FiHeadphones className="text-fuchsia-300" size={15} />
                                <span className="text-[10px] font-bold tracking-widest text-slate-300">GAANAVERSE ORIGINAL</span>
                            </div>
                            <motion.div animate={isPlaying ? { scale: [1, 1.02, 1] } : { scale: 1 }} transition={isPlaying ? { duration: 3, repeat: Infinity } : { duration: 0.3 }} className="relative flex aspect-square w-full max-w-xs items-center justify-center rounded-3xl border border-white/10 bg-linear-to-br from-[#35245A] to-[#111729] p-10 shadow-2xl shadow-black/30 sm:max-w-sm">
                                <img src={musicIcon} alt="GaanaVerse music artwork" className="h-full w-full object-contain drop-shadow-2xl" />
                            </motion.div>
                            <div className="relative mt-8 text-center">
                                <p className="text-xs font-semibold tracking-widest text-fuchsia-300">YOUR MUSIC. YOUR SPACE.</p>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
                            <div className="mb-8">
                                <p className="mb-3 text-xs font-bold tracking-widest text-fuchsia-400">{isPlaying ? "NOW PLAYING" : "YOUR SELECTED TRACK"}</p>
                                <h1 className="wrap-break-word text-3xl font-black leading-tight tracking-tight sm:text-4xl">{track.title}</h1>
                                <p className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                                    <FiMusic className="text-fuchsia-400" />
                                    {track.artist?.username || "Unknown Artist"}
                                </p>
                            </div>

                            <audio ref={audioRef} src={track.uri} preload="auto" onPlay={() => { setIsPlaying(true); setAutoplayBlocked(false); }} onPause={() => setIsPlaying(false)} onWaiting={() => setIsBuffering(true)} onCanPlay={() => setIsBuffering(false)} onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)} onLoadedMetadata={(e) => { setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0); setIsBuffering(false); }} onEnded={handleTrackEnd} onError={() => { setIsBuffering(false); setIsPlaying(false); setAudioError("This audio file could not be loaded."); }} />

                            <div className="mb-5 flex min-h-6 items-center gap-2 text-xs text-slate-400">
                                {isBuffering && <><FiLoader className="animate-spin text-fuchsia-400" /> Loading audio...</>}
                                {autoplayBlocked && !isPlaying && <><FiPlay className="text-amber-400" /> Press play to start listening.</>}
                                {audioError && <><FiAlertCircle className="text-red-400" /> {audioError}</>}
                            </div>

                            <div>
                                <input type="range" min="0" max={duration || 0} step="0.1" value={Math.min(currentTime, duration || 0)} onChange={handleSeek} disabled={!duration} aria-label="Track progress" className="h-1.5 w-full cursor-pointer accent-fuchsia-400 disabled:cursor-not-allowed" />
                                <div className="mt-3 flex justify-between text-xs font-medium tabular-nums text-slate-500">
                                    <span>{formatTime(currentTime)}</span>
                                    <span>{formatTime(duration)}</span>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center justify-center gap-9">
                                <button onClick={() => changeTrack(index - 1)} disabled={index <= 0} aria-label="Previous track" className="cursor-pointer text-slate-400 transition hover:scale-110 hover:text-white disabled:cursor-not-allowed disabled:opacity-25">
                                    <FiSkipBack size={24} />
                                </button>
                                <button onClick={togglePlayback} aria-label={isPlaying ? "Pause" : "Play"} className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-linear-to-r from-violet-500 to-fuchsia-500 shadow-xl shadow-fuchsia-500/20 transition hover:scale-105 active:scale-95">
                                    {isBuffering ? <FiLoader size={25} className="animate-spin" /> : isPlaying ? <FiPause size={27} /> : <FiPlay size={27} className="ml-1" />}
                                </button>
                                <button onClick={() => changeTrack(index + 1)} disabled={index >= tracks.length - 1} aria-label="Next track" className="cursor-pointer text-slate-400 transition hover:scale-110 hover:text-white disabled:cursor-not-allowed disabled:opacity-25">
                                    <FiSkipForward size={24} />
                                </button>
                            </div>

                            <div className="mt-8 flex items-center justify-center gap-4 border-t border-white/10 pt-7">
                                <button onClick={toggleMute} aria-label={volume > 0 ? "Mute" : "Unmute"} className="cursor-pointer text-slate-400 transition hover:text-white">
                                    {volume > 0 ? <FiVolume2 size={20} /> : <FiVolumeX size={20} />}
                                </button>
                                <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(Number(e.target.value))} aria-label="Volume" className="w-32 cursor-pointer accent-fuchsia-400" />
                                <span className="w-10 text-right text-xs font-semibold tabular-nums text-slate-500">{Math.round(volume * 100)}%</span>
                                <button onClick={() => setRepeat(current => !current)} aria-label="Toggle repeat" aria-pressed={repeat} className={`cursor-pointer transition ${repeat ? "text-fuchsia-400" : "text-slate-500 hover:text-white"}`}>
                                    <FiRepeat size={19} />
                                </button>
                            </div>

                            <p className="mt-8 text-center text-[10px] font-semibold tracking-widest text-slate-600">SPACE PLAY/PAUSE · ← → SEEK · M MUTE</p>
                        </div>
                    </div>
                </motion.section>
            </div>
        </main>
    );
}

export default TrackPlayer