import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { API } from "../../Context Api/AuthContext";
import toast from "react-hot-toast";
import {
    FiUploadCloud,
    FiMusic,
    FiFile,
    FiCheckCircle,
    FiLoader,
    FiX,
    FiHeadphones,
    FiArrowRight,
    FiAlertCircle,
    FiDisc,
    FiRadio
} from "react-icons/fi";

const MAX_TITLE_LENGTH = 100;

const VALID_AUDIO_FORMATS = [
    ".mp3",
    ".wav",
    ".ogg",
    ".m4a",
    ".aac",
    ".flac",
    ".opus",
    ".wma"
];

const isAudioFile = (file) => {
    if (!file) return false;

    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();

    return file.type?.startsWith("audio/") || VALID_AUDIO_FORMATS.includes(extension);
};

const formatSize = (bytes) => {
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const pageVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12
        }
    }
};

const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: "easeOut"
        }
    }
};

function Upload() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    const [title, setTitle] = useState("");
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [previewUrl, setPreviewUrl] = useState("");

    const hasValidTitle = Boolean(title.trim());
    const hasValidFile = Boolean(file && isAudioFile(file));

    // Audio preview URL
    useEffect(() => {
        if (!file) {
            setPreviewUrl("");
            return;
        }

        const url = URL.createObjectURL(file);
        setPreviewUrl(url);

        return () => URL.revokeObjectURL(url);
    }, [file]);

    // Select audio file
    const handleFileSelection = (selectedFile) => {
        if (!selectedFile) return;

        if (!isAudioFile(selectedFile)) {
            toast.error("Please select a valid audio file.");
            return;
        }

        setFile(selectedFile);
    };

    // File input change
    const handleFileChange = (event) => {
        handleFileSelection(event.target.files?.[0]);
    };

    // Drag and drop
    const handleDragOver = (event) => {
        event.preventDefault();

        if (!loading) {
            setIsDragging(true);
        }
    };

    const handleDragLeave = (event) => {
        event.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);

        if (loading) return;

        handleFileSelection(event.dataTransfer.files?.[0]);
    };

    // Remove selected file
    const removeFile = () => {
        if (loading) return;

        setFile(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Upload track
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loading) return;

        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            toast.error("Please enter a track title.");
            return;
        }

        if (trimmedTitle.length > MAX_TITLE_LENGTH) {
            toast.error(`Title cannot exceed ${MAX_TITLE_LENGTH} characters.`);
            return;
        }

        if (!file || !isAudioFile(file)) {
            toast.error("Please select a valid audio file.");
            return;
        }

        const formData = new FormData();
        formData.append("title", trimmedTitle);
        formData.append("music", file);

        try {
            setLoading(true);
            setProgress(0);

            const res = await API.post("/api/music/upload", formData, {
                onUploadProgress: (event) => {
                    if (event.total) {
                        const percentage = Math.round((event.loaded / event.total) * 100);
                        setProgress(Math.min(percentage, 100));
                    }
                }
            });

            toast.success(res.data?.message || "Music uploaded successfully!");
            navigate("/artist/tracks");
        } catch (err) {
            console.error("Music upload failed:", err);

            toast.error(
                err.response?.data?.message ||
                "Unable to upload your music. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const animationProps = shouldReduceMotion
        ? {}
        : {
            variants: sectionVariants
        };

    return (
        <main className="min-h-screen overflow-hidden bg-[#070B16] px-4 py-10 text-white sm:px-8 lg:px-12 lg:py-14">
            <motion.div
                variants={pageVariants}
                initial="hidden"
                animate="visible"
                className="mx-auto max-w-5xl"
            >
                {/* PAGE HEADER */}
                <motion.header
                    {...animationProps}
                    className="mb-10 sm:mb-12"
                >
                    <motion.div
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-400/5 px-4 py-2 text-xs font-bold tracking-wider text-fuchsia-300"
                    >
                        <FiDisc size={15} />
                        GAANAVERSE CREATOR STUDIO
                    </motion.div>

                    <h1 className="text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                        Share your
                        <span className="mt-1 block bg-linear-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                            sound with the world.
                        </span>
                    </h1>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                        Your creativity deserves to be heard. Upload your original music and make it part of the GaanaVerse community.
                    </p>
                </motion.header>

                {/* UPLOAD CARD */}
                <motion.section
                    {...animationProps}
                    className="overflow-hidden rounded-3xl border border-white/10 bg-[#0D1425] shadow-2xl shadow-black/30"
                >
                    {/* CARD HEADER */}
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-linear-to-r from-violet-500/5 via-transparent to-fuchsia-500/5 px-5 py-6 sm:px-8">
                        <div>
                            <h2 className="text-xl font-black sm:text-2xl">
                                Upload new music
                            </h2>

                            <p className="mt-2 text-sm text-zinc-500">
                                Bring your next creation to life.
                            </p>
                        </div>

                        <motion.div
                            whileHover={shouldReduceMotion ? undefined : { rotate: 8, scale: 1.08 }}
                            className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-fuchsia-400/20 bg-fuchsia-400/10 text-2xl text-fuchsia-300"
                        >
                            <FiHeadphones />
                        </motion.div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="space-y-9 p-5 sm:p-8 lg:p-10"
                    >
                        {/* TRACK TITLE */}
                        <motion.section {...animationProps}>
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/10 text-lg text-violet-300">
                                    <FiMusic />
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold text-white">
                                        Track information
                                    </h3>

                                    <p className="mt-1 text-xs text-zinc-500">
                                        Give your music its identity.
                                    </p>
                                </div>
                            </div>

                            <label
                                htmlFor="title"
                                className="mb-3 block text-xs font-bold tracking-wider text-zinc-400"
                            >
                                TRACK TITLE <span className="text-fuchsia-400">*</span>
                            </label>

                            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#080E1C] px-4 py-4 transition duration-300 focus-within:border-fuchsia-400/50 focus-within:ring-4 focus-within:ring-fuchsia-400/5 sm:px-5">
                                <FiMusic className="shrink-0 text-xl text-fuchsia-300" />

                                <input
                                    id="title"
                                    type="text"
                                    name="title"
                                    value={title}
                                    onChange={(event) => setTitle(event.target.value)}
                                    maxLength={MAX_TITLE_LENGTH}
                                    placeholder="Enter your track name..."
                                    disabled={loading}
                                    className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-white outline-none placeholder:text-zinc-600 sm:text-base"
                                />

                                {hasValidTitle && (
                                    <motion.div
                                        initial={shouldReduceMotion ? false : { scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-400/10"
                                    >
                                        <FiCheckCircle className="text-xl text-emerald-400" />
                                    </motion.div>
                                )}
                            </div>

                            <div className="mt-2 flex justify-between gap-3 text-xs text-zinc-500">
                                <span>Choose a title that represents your music.</span>

                                <span className="shrink-0 tabular-nums">
                                    {title.length}/{MAX_TITLE_LENGTH}
                                </span>
                            </div>
                        </motion.section>

                        {/* AUDIO FILE */}
                        <motion.section {...animationProps}>
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex size-10 items-center justify-center rounded-xl border border-fuchsia-400/15 bg-fuchsia-400/10 text-lg text-fuchsia-300">
                                    <FiUploadCloud />
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold text-white">
                                        Your audio
                                    </h3>

                                    <p className="mt-1 text-xs text-zinc-500">
                                        Select the audio you want to publish.
                                    </p>
                                </div>
                            </div>

                            <input
                                ref={fileInputRef}
                                id="music"
                                type="file"
                                name="music"
                                accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac,.opus,.wma"
                                onChange={handleFileChange}
                                disabled={loading}
                                className="hidden"
                            />

                            {!file ? (
                                <motion.label
                                    htmlFor="music"
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    whileHover={shouldReduceMotion ? undefined : { scale: 1.005 }}
                                    animate={{
                                        borderColor: isDragging ? "#E879F9" : "#FFFFFF26",
                                        backgroundColor: isDragging ? "rgba(217,70,239,0.09)" : "rgba(8,14,28,1)"
                                    }}
                                    transition={{ duration: 0.2 }}
                                    className="group flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-10 text-center"
                                >
                                    <motion.div
                                        animate={
                                            shouldReduceMotion
                                                ? {}
                                                : isDragging
                                                    ? { y: -6, scale: 1.08 }
                                                    : { y: 0, scale: 1 }
                                        }
                                        className="mb-5 flex size-20 items-center justify-center rounded-3xl border border-fuchsia-400/20 bg-linear-to-br from-violet-500/20 to-fuchsia-500/10 text-4xl text-fuchsia-300"
                                    >
                                        <FiUploadCloud />
                                    </motion.div>

                                    <h4 className="text-lg font-black sm:text-xl">
                                        {isDragging ? "Drop your music here" : "Upload your audio"}
                                    </h4>

                                    <p className="mt-2 text-sm text-zinc-500">
                                        Drag and drop your file or browse your device.
                                    </p>

                                    <motion.span
                                        whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-fuchsia-950/20 transition hover:brightness-110"
                                    >
                                        <FiFile size={17} />
                                        Browse files
                                        <FiArrowRight size={15} />
                                    </motion.span>

                                    <p className="mt-5 text-xs text-zinc-600">
                                        MP3, WAV, OGG, M4A, AAC, FLAC and more
                                    </p>
                                </motion.label>
                            ) : (
                                <motion.div
                                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className="overflow-hidden rounded-2xl border border-emerald-400/20 bg-linear-to-br from-emerald-400/5 via-fuchsia-400/5 to-violet-500/5"
                                >
                                    <div className="flex items-center gap-3 p-4 sm:p-5">
                                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-fuchsia-400/15 bg-fuchsia-400/10 text-xl text-fuchsia-300">
                                            <FiMusic />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="wrap-break-word text-sm font-bold text-white">
                                                {file.name}
                                            </p>

                                            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                                                <span>{formatSize(file.size)}</span>
                                                <span className="size-1 rounded-full bg-zinc-600" />
                                                <span>{file.type || "Audio file"}</span>
                                            </div>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-3">
                                            <motion.div
                                                initial={shouldReduceMotion ? false : { scale: 0, rotate: -30 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                                className="flex size-9 items-center justify-center rounded-full bg-emerald-400/10"
                                            >
                                                <FiCheckCircle className="text-lg text-emerald-400" />
                                            </motion.div>

                                            <button
                                                type="button"
                                                onClick={removeFile}
                                                disabled={loading}
                                                aria-label="Remove audio file"
                                                className="flex size-9 cursor-pointer items-center justify-center rounded-xl text-zinc-500 transition hover:bg-red-400/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40"
                                            >
                                                <FiX size={18} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* AUDIO PREVIEW */}
                                    {previewUrl && (
                                        <div className="border-t border-white/10 px-4 py-4 sm:px-5">
                                            <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-zinc-400">
                                                <FiHeadphones className="text-fuchsia-400" />
                                                PREVIEW YOUR TRACK
                                            </div>

                                            <audio
                                                key={previewUrl}
                                                src={previewUrl}
                                                controls
                                                preload="metadata"
                                                className="h-10 w-full"
                                            />
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </motion.section>

                        {/* UPLOAD PROGRESS */}
                        {loading && (
                            <motion.div
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="rounded-2xl border border-fuchsia-400/15 bg-fuchsia-400/5 p-5"
                            >
                                <div className="mb-4 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <FiLoader className="animate-spin text-lg text-fuchsia-300" />

                                        <div>
                                            <p className="text-sm font-bold text-white">
                                                {progress >= 100 ? "Finalizing your upload..." : "Uploading your music..."}
                                            </p>

                                            <p className="mt-1 text-xs text-zinc-500">
                                                Please keep this page open.
                                            </p>
                                        </div>
                                    </div>

                                    <span className="text-sm font-black tabular-nums text-fuchsia-300">
                                        {progress}%
                                    </span>
                                </div>

                                <div
                                    role="progressbar"
                                    aria-label="Upload progress"
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    aria-valuenow={progress}
                                    className="h-2 overflow-hidden rounded-full bg-slate-800"
                                >
                                    <motion.div
                                        className="h-full rounded-full bg-linear-to-r from-violet-500 via-fuchsia-500 to-pink-400"
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.25 }}
                                    />
                                </div>
                            </motion.div>
                        )}

                        {/* COPYRIGHT NOTICE */}
                        <motion.div
                            {...animationProps}
                            className="flex items-start gap-3 rounded-2xl border border-amber-400/10 bg-amber-400/5 p-4"
                        >
                            <FiAlertCircle className="mt-0.5 shrink-0 text-amber-400" />

                            <p className="text-xs leading-6 text-zinc-400">
                                Make sure you own the music or have the necessary permission to upload and distribute it.
                            </p>
                        </motion.div>

                        {/* PUBLISH BUTTON */}
                        <motion.div
                            {...animationProps}
                            className="flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                                <FiRadio className="text-fuchsia-400" />
                                Ready to share your sound?
                            </div>

                            <motion.button
                                type="submit"
                                disabled={loading || !hasValidTitle || !hasValidFile}
                                whileHover={
                                    shouldReduceMotion || loading
                                        ? undefined
                                        : { y: -3, scale: 1.02 }
                                }
                                whileTap={
                                    shouldReduceMotion || loading
                                        ? undefined
                                        : { scale: 0.97 }
                                }
                                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-linear-to-r from-violet-600 via-fuchsia-600 to-pink-600 px-8 py-4 text-sm font-black text-white shadow-xl shadow-fuchsia-950/20 transition disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                            >
                                {loading ? (
                                    <>
                                        <FiLoader className="animate-spin text-lg" />
                                        Uploading...
                                    </>
                                ) : (
                                    <>
                                        <FiUploadCloud size={19} />
                                        Publish track
                                        <FiArrowRight size={16} />
                                    </>
                                )}
                            </motion.button>
                        </motion.div>
                    </form>
                </motion.section>

                {/* FOOTER */}
                <motion.footer
                    {...animationProps}
                    className="mt-9 flex flex-col items-center gap-2 text-center"
                >
                    <div className="flex items-center gap-2 text-sm font-bold text-zinc-400">
                        <FiDisc className="text-fuchsia-400" />
                        GAANAVERSE CREATOR STUDIO
                    </div>

                    <p className="text-xs font-semibold tracking-widest text-zinc-600">
                        CREATE · UPLOAD · INSPIRE
                    </p>
                </motion.footer>
            </motion.div>
        </main>
    );
}

export default Upload