import { motion, useReducedMotion } from "framer-motion";
import logo from "../../assets/logo.png";

function Loading({
    progress = null,
    remainingTime = null,
    status = "Preparing your experience..."
}) {
    const shouldReduceMotion = useReducedMotion();

    const hasProgress = Number.isFinite(progress);
    const safeProgress = hasProgress
        ? Math.min(100, Math.max(0, progress))
        : 0;

    const isComplete = hasProgress && safeProgress >= 100;

    const bars = [16, 28, 20, 36, 24, 32, 18];

    return (
        <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-slate-950 px-5 py-10 text-white">

            {/* Background */}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-slate-900 via-slate-950 to-indigo-950/60" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-3xl sm:size-96" />

            <motion.div
                animate={shouldReduceMotion ? {} : { x: [0, 25, 0], y: [0, -15, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -left-32 top-10 size-72 rounded-full bg-cyan-500/10 blur-3xl"
            />

            <motion.div
                animate={shouldReduceMotion ? {} : { x: [0, -20, 0], y: [0, 15, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -bottom-32 -right-24 size-80 rounded-full bg-fuchsia-500/10 blur-3xl"
            />

            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/70 via-transparent to-slate-950/20" />

            {/* Main Content */}
            <div className="relative z-10 flex w-full max-w-sm flex-col items-center">

                {/* Logo */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative mb-7 size-24 sm:size-28"
                >
                    <div className="absolute -inset-3 rounded-full bg-linear-to-br from-cyan-400/15 via-violet-500/10 to-fuchsia-500/15 blur-xl" />

                    <div className="relative size-full overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-2 shadow-2xl shadow-violet-950/30">
                        <motion.img
                            src={logo}
                            alt="GaanaVerse"
                            animate={shouldReduceMotion ? {} : { scale: [1, 1.04, 1] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="size-full object-contain"
                        />
                    </div>
                </motion.div>

                {/* Brand */}
                <motion.h1
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-linear-to-r from-cyan-300 via-violet-300 to-fuchsia-400 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl"
                >
                    GaanaVerse
                </motion.h1>

                {/* Equalizer */}
                <div className="mt-9 flex h-10 items-center gap-1.5" aria-hidden="true">
                    {bars.map((height, index) => (
                        <motion.span
                            key={index}
                            animate={
                                shouldReduceMotion
                                    ? {}
                                    : { height: [`${height}px`, "36px", `${height}px`] }
                            }
                            transition={{
                                duration: 0.85,
                                repeat: Infinity,
                                repeatType: "reverse",
                                delay: index * 0.09,
                                ease: "easeInOut"
                            }}
                            className="w-1.5 rounded-full bg-linear-to-t from-violet-500 to-cyan-300"
                            style={{ height }}
                        />
                    ))}
                </div>

                {/* Loading Status */}
                <div className="mt-5 flex min-h-6 items-center justify-center gap-1.5">
                    <motion.p
                        key={isComplete ? "complete" : status}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-sm font-medium text-slate-300"
                    >
                        {isComplete ? "Ready to play" : status}
                    </motion.p>

                    {!isComplete && !shouldReduceMotion && (
                        <div className="flex items-center gap-0.5">
                            {[0, 1, 2].map((dot) => (
                                <motion.span
                                    key={dot}
                                    animate={{ opacity: [0.2, 1, 0.2] }}
                                    transition={{
                                        duration: 1,
                                        repeat: Infinity,
                                        delay: dot * 0.2
                                    }}
                                    className="size-1 rounded-full bg-cyan-300"
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Progress */}
                <div className="mt-8 w-full rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-xl shadow-black/10">
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-bold tabular-nums text-cyan-300">
                            {hasProgress ? `${Math.round(safeProgress)}%` : "Loading..."}
                        </span>
                    </div>

                    <div
                        className="h-1.5 overflow-hidden rounded-full bg-slate-800"
                        role="progressbar"
                        aria-label="Loading progress"
                        aria-valuemin={hasProgress ? 0 : undefined}
                        aria-valuemax={hasProgress ? 100 : undefined}
                        aria-valuenow={hasProgress ? Math.round(safeProgress) : undefined}
                        aria-busy={!isComplete}
                    >
                        {hasProgress ? (
                            <motion.div
                                animate={{ width: `${safeProgress}%` }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="h-full rounded-full bg-linear-to-r from-cyan-400 via-violet-400 to-fuchsia-400"
                            />
                        ) : (
                            <motion.div
                                animate={shouldReduceMotion ? {} : { x: ["-100%", "300%"] }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="h-full w-1/3 rounded-full bg-linear-to-r from-cyan-400 via-violet-400 to-fuchsia-400"
                            />
                        )}
                    </div>

                    {remainingTime && !isComplete && (
                        <p className="mt-3 text-right text-xs tabular-nums text-slate-500">
                            {remainingTime}
                        </p>
                    )}
                </div>
            </div>
        </main>
    );
}

export default Loading