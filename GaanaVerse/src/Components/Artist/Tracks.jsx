import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    FiArrowLeft,
    FiMusic,
    FiPlay,
    FiSearch,
    FiUpload,
    FiTrash2,
    FiX,
    FiAlertTriangle,
    FiLoader,
    FiDisc,
    FiHeadphones,
} from "react-icons/fi";
import useAuth, { API } from "../../Context Api/AuthContext";
import useFetch from "../../Custom Hooks/useFetch";
import musicIcon from "../../assets/icon.png";
import toast from "react-hot-toast";

function Tracks() {
    const navigate = useNavigate();
    const { user, loading: authLoading } = useAuth();
    const [music, loading, error] = useFetch("/api/music");

    const [search, setSearch] = useState("");
    const [deletedTracks, setDeletedTracks] = useState([]);
    const [selectedTrack, setSelectedTrack] = useState(null);
    const [deleting, setDeleting] = useState(false);

    // Prevent background scrolling while the modal is open
    useEffect(() => {
        if (!selectedTrack) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedTrack]);

    const tracks = useMemo(() => {
        if (!Array.isArray(music)) return [];

        const currentUserId = user?._id ?? user?.id;

        return music.filter(
            (song) =>
                String(song.artist?._id) === String(currentUserId) &&
                !deletedTracks.includes(song._id)
        );
    }, [music, user?._id, user?.id, deletedTracks]);

    const filteredTracks = useMemo(() => {
        const query = search.trim().toLowerCase();

        return tracks.filter((song) =>
            song.title?.toLowerCase().includes(query)
        );
    }, [tracks, search]);

    const handleDelete = async () => {
        if (!selectedTrack || deleting) return;

        try {
            setDeleting(true);

            const res = await API.delete(
                `/api/music/delete/${selectedTrack._id}`
            );

            setDeletedTracks((current) => [
                ...current,
                selectedTrack._id,
            ]);

            setSelectedTrack(null);

            toast.success(
                res.data?.message || "Track deleted successfully!"
            );
        } catch (err) {
            console.error("Track deletion failed:", err);

            toast.error(
                err.response?.data?.message ||
                "Unable to delete this track. Please try again."
            );
        } finally {
            setDeleting(false);
        }
    };

    if (authLoading || loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#080914] text-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="size-11 animate-spin rounded-full border-2 border-fuchsia-400/20 border-t-fuchsia-400" />
                    <p className="text-sm font-medium text-slate-400">
                        Loading your music library...
                    </p>
                </div>
            </main>
        );
    }

    if (error || !user) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#080914] px-5 text-center text-white">
                <div className="flex size-16 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10">
                    <FiAlertTriangle className="text-3xl text-red-400" />
                </div>

                <h2 className="text-xl font-bold">
                    Unable to load your music
                </h2>

                <p className="text-sm text-slate-400">
                    Please refresh the page and try again.
                </p>

                <button
                    onClick={() => navigate("/artist")}
                    className="mt-2 flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                    <FiArrowLeft size={17} />
                    Back to Dashboard
                </button>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#080914] px-4 py-7 text-white sm:px-6 lg:px-10 lg:py-10">
            {/* Background */}
            <div className="pointer-events-none absolute -left-40 top-20 size-80 rounded-full bg-violet-600/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-10 size-80 rounded-full bg-fuchsia-600/10 blur-3xl" />

            <div className="relative mx-auto max-w-6xl">
                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mb-9"
                >
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div>
                            <div className="mb-3 flex items-center gap-2">
                                <span className="size-1.5 rounded-full bg-fuchsia-400" />

                                <p className="text-xs font-bold tracking-[0.2em] text-fuchsia-400">
                                    ARTIST STUDIO / MUSIC LIBRARY
                                </p>
                            </div>

                            <h1 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                                My{" "}
                                <span className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                                    Tracks
                                </span>
                            </h1>

                            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-400">
                                Your music collection, all in one place.
                                Manage your uploads and keep your library organized.
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/artist/upload")}
                            className="flex w-fit cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-linear-to-r from-violet-500 to-fuchsia-500 px-5 py-3.5 text-sm font-bold shadow-lg shadow-fuchsia-500/20 transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
                        >
                            <FiUpload size={17} />
                            Upload New Track
                        </button>
                    </div>
                </motion.header>

                {/* Overview */}
                <section className="mb-7 grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111321] p-5">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                            <FiDisc size={23} />
                        </div>

                        <div>
                            <p className="text-xs font-semibold tracking-wider text-slate-500">
                                TOTAL TRACKS
                            </p>

                            <p className="mt-1 text-2xl font-black tabular-nums">
                                {tracks.length}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111321] p-5">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-fuchsia-500/10 text-fuchsia-400">
                            <FiHeadphones size={23} />
                        </div>

                        <div>
                            <p className="text-xs font-semibold tracking-wider text-slate-500">
                                LIBRARY STATUS
                            </p>

                            <p className="mt-1 text-lg font-bold">
                                {tracks.length ? "Your collection" : "Ready for music"}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Search and Library Heading */}
                <section className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-lg font-bold">
                            Your Collection
                        </h2>

                        <p className="mt-1 text-xs text-slate-500">
                            Select a track to open the music player.
                        </p>
                    </div>

                    <div className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-[#111321] px-4 transition focus-within:border-fuchsia-400/40 sm:max-w-sm">
                        <FiSearch
                            className="shrink-0 text-slate-500"
                            size={17}
                        />

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search your tracks..."
                            aria-label="Search tracks"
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

                {/* Track List */}
                <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111321] shadow-xl shadow-black/10">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6">
                        <div>
                            <p className="text-xs font-bold tracking-widest text-slate-400">
                                TRACK DETAILS
                            </p>

                            <p className="mt-1 text-xs text-slate-600">
                                {filteredTracks.length}{" "}
                                {filteredTracks.length === 1 ? "track" : "tracks"} displayed
                            </p>
                        </div>

                        <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold tabular-nums text-slate-400">
                            {filteredTracks.length} / {tracks.length}
                        </span>
                    </div>

                    {filteredTracks.length > 0 ? (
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
                                    className="group flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-white/5 sm:gap-5 sm:px-6"
                                >
                                    <button
                                        onClick={() => navigate(`/artist/track/${song._id}`)}
                                        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left sm:gap-4"
                                    >
                                        <span className="w-5 shrink-0 text-xs font-semibold tabular-nums text-slate-600 transition group-hover:text-fuchsia-400">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-linear-to-br from-violet-500/20 to-fuchsia-500/20 sm:size-14">
                                            <img
                                                src={musicIcon}
                                                alt=""
                                                className="size-9 object-contain sm:size-10"
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="line-clamp-2 wrap-break-word text-sm font-bold text-white transition group-hover:text-fuchsia-300 sm:text-base">
                                                {song.title || "Untitled Track"}
                                            </h3>

                                            <p className="mt-1 truncate text-xs text-slate-500">
                                                {song.artist?.username || "Unknown Artist"}
                                            </p>
                                        </div>

                                        <div className="mr-2 hidden size-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition group-hover:border-fuchsia-400/30 group-hover:bg-fuchsia-500 group-hover:text-white sm:flex">
                                            <FiPlay size={15} />
                                        </div>
                                    </button>

                                    <button
                                        onClick={() => setSelectedTrack(song)}
                                        aria-label={`Delete ${song.title || "track"}`}
                                        title="Delete track"
                                        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-500 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-400"
                                    >
                                        <FiTrash2 size={17} />
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-5 py-16 text-center">
                            <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                                {search ? (
                                    <FiSearch className="text-3xl text-slate-500" />
                                ) : (
                                    <FiMusic className="text-3xl text-slate-500" />
                                )}
                            </div>

                            <h3 className="text-lg font-bold">
                                {search ? "No matching tracks" : "Your library is empty"}
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                {search
                                    ? "We couldn't find a track matching your search. Try another title."
                                    : "Your music journey starts here. Upload your first track and it will appear in this collection."}
                            </p>

                            {!search && (
                                <button
                                    onClick={() => navigate("/artist/upload")}
                                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-linear-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-bold transition hover:brightness-110"
                                >
                                    <FiUpload size={16} />
                                    Upload Your First Track
                                </button>
                            )}
                        </div>
                    )}
                </section>

                {/* Delete Confirmation Modal */}
                <AnimatePresence>
                    {selectedTrack && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-sm"
                            onClick={() => !deleting && setSelectedTrack(null)}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                                transition={{ duration: 0.2 }}
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="delete-track-title"
                                className="my-auto w-full max-w-md rounded-3xl border border-white/10 bg-[#151625] p-6 shadow-2xl shadow-black/40 sm:p-8"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="mb-6 flex items-start justify-between">
                                    <div className="flex size-14 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-400">
                                        <FiTrash2 size={24} />
                                    </div>

                                    <button
                                        onClick={() => setSelectedTrack(null)}
                                        disabled={deleting}
                                        aria-label="Close dialog"
                                        className="cursor-pointer rounded-lg p-2 text-slate-500 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <FiX size={20} />
                                    </button>
                                </div>

                                <h2
                                    id="delete-track-title"
                                    className="text-xl font-black"
                                >
                                    Delete this track?
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-slate-400">
                                    You're about to permanently delete{" "}
                                    <span className="font-bold text-white">
                                        {selectedTrack.title || "Untitled Track"}
                                    </span>{" "}
                                    from your music library. This action cannot be undone.
                                </p>

                                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                    <button
                                        onClick={() => setSelectedTrack(null)}
                                        disabled={deleting}
                                        className="cursor-pointer rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={handleDelete}
                                        disabled={deleting}
                                        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {deleting ? (
                                            <>
                                                <FiLoader className="animate-spin" size={16} />
                                                Deleting...
                                            </>
                                        ) : (
                                            <>
                                                <FiTrash2 size={16} />
                                                Delete Track
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}

export default Tracks