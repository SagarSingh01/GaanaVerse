import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
    FiArrowRight,
    FiArrowUpRight,
    FiCheck,
    FiCheckCircle,
    FiDisc,
    FiEdit3,
    FiFolder,
    FiHeadphones,
    FiHeart,
    FiLayers,
    FiMusic,
    FiStar,
    FiUpload,
    FiZap
} from "react-icons/fi";
import useAuth from "../../Context Api/AuthContext";

const fadeUp = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
};

const workspace = [
    {
        title: "Upload Music",
        description: "Bring your latest creation to GaanaVerse and share it with the world.",
        icon: FiUpload,
        path: "/artist/upload",
        label: "START CREATING",
        accent: "amber"
    },
    {
        title: "Your Music",
        description: "Manage your tracks, organize your releases and keep your library updated.",
        icon: FiFolder,
        path: "/artist/tracks",
        label: "YOUR LIBRARY",
        accent: "violet"
    }
];

const journey = [
    {
        number: "01",
        title: "Create",
        description: "Turn your ideas and inspiration into something original.",
        icon: FiEdit3,
        color: "text-amber-300",
        background: "bg-amber-400/10",
        border: "group-hover:border-amber-400/30"
    },
    {
        number: "02",
        title: "Publish",
        description: "Give your music a home and make it ready to discover.",
        icon: FiDisc,
        color: "text-violet-300",
        background: "bg-violet-400/10",
        border: "group-hover:border-violet-400/30"
    },
    {
        number: "03",
        title: "Connect",
        description: "Reach listeners and let your sound find its audience.",
        icon: FiHeart,
        color: "text-pink-300",
        background: "bg-pink-400/10",
        border: "group-hover:border-pink-400/30"
    }
];

const checklist = [
    "Choose a clear and memorable title.",
    "Add artwork that represents your music.",
    "Review your track details before publishing.",
    "Make sure your audio is ready to share."
];

const tips = [
    {
        title: "Build Your Identity",
        description: "Create an artist profile that reflects your sound and personality.",
        icon: FiHeadphones
    },
    {
        title: "Stay Organized",
        description: "Keep your releases and creative work easy to manage.",
        icon: FiLayers
    },
    {
        title: "Keep Creating",
        description: "Consistency helps you develop your style and creative voice.",
        icon: FiStar
    }
];

function SectionHeading({ eyebrow, title, description, accent = "amber" }) {
    return (
        <motion.div variants={fadeUp} className="mb-8 sm:mb-10">
            <p className={`text-[10px] font-bold tracking-[0.2em] sm:text-xs ${accent === "violet" ? "text-violet-300" : "text-amber-400"}`}>{eyebrow}</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">{title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">{description}</p>
        </motion.div>
    );
}

function Overview() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const reduceMotion = useReducedMotion();
    const [completed, setCompleted] = useState([]);

    const username = user?.username || "Creator";
    const completion = Math.round((completed.length / checklist.length) * 100);

    const toggleChecklist = (index) => {
        setCompleted((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
    };

    const sectionAnimation = {
        initial: reduceMotion ? false : "hidden",
        whileInView: "visible",
        variants: stagger,
        viewport: { once: true, amount: 0.12 }
    };

    return (
        <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
            {/* HERO */}
            <section className="relative isolate overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 -z-10 bg-linear-to-br from-slate-900 via-slate-950 to-slate-950" />
                <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-96 rounded-full bg-amber-500/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 size-96 rounded-full bg-violet-600/10 blur-3xl" />

                <div className="relative mx-auto grid min-h-[85svh] max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 lg:min-h-190 lg:grid-cols-[1fr_0.85fr] lg:gap-4 lg:px-12 lg:py-20">
                    <motion.div initial={reduceMotion ? false : "hidden"} animate="visible" variants={stagger} className="relative z-10 max-w-2xl">
                        <motion.div variants={fadeUp}>
                            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-amber-200 sm:text-xs">
                                <FiZap className="text-amber-300" />
                                GAANAVERSE <span className="text-amber-400/40">/</span> ARTIST STUDIO
                            </span>
                        </motion.div>

                        <motion.h1 variants={fadeUp} className="mt-8 text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
                            Every beat begins with <span className="bg-linear-to-r from-amber-200 via-amber-300 to-orange-400 bg-clip-text text-transparent">you.</span>
                        </motion.h1>

                        <motion.h2 variants={fadeUp} className="mt-7 wrap-break-word text-xl font-semibold text-slate-200 sm:text-2xl">
                            Welcome back, <span className="bg-linear-to-r from-amber-200 to-amber-400 bg-clip-text font-bold text-transparent">{username}</span> <span className="inline-block">👋</span>
                        </motion.h2>

                        <motion.p variants={fadeUp} className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
                            Your creative space starts here. Bring your ideas to life, share your music and bring your sound closer to the people who love it.
                        </motion.p>

                        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
                            <button onClick={() => navigate("/artist/upload")} className="group inline-flex cursor-pointer items-center gap-3 rounded-xl bg-linear-to-r from-amber-300 to-amber-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/10 transition hover:-translate-y-0.5 hover:shadow-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
                                <FiUpload className="text-lg" /> Upload your music <FiArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                            <button onClick={() => navigate("/artist/analytics")} className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                                Explore your Analytics <FiArrowRight />
                            </button>
                        </motion.div>

                        <motion.div variants={fadeUp} className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6">
                            <div className="flex -space-x-2">
                                <span className="flex size-9 items-center justify-center rounded-full border-2 border-slate-950 bg-amber-400/20 text-amber-300"><FiMusic /></span>
                                <span className="flex size-9 items-center justify-center rounded-full border-2 border-slate-950 bg-violet-400/20 text-violet-300"><FiHeadphones /></span>
                                <span className="flex size-9 items-center justify-center rounded-full border-2 border-slate-950 bg-pink-400/20 text-pink-300"><FiHeart /></span>
                            </div>
                            <p className="text-xs leading-5 text-slate-400">Create something original.<br /><span className="font-semibold text-slate-200">Let the world hear it.</span></p>
                        </motion.div>
                    </motion.div>

                    {/* VINYL ARTWORK */}
                    <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: reduceMotion ? 0 : 0.2 }} className="relative mx-auto flex aspect-square w-full max-w-97.5 items-center justify-center lg:max-w-115">
                        <div className="absolute inset-10 rounded-full bg-amber-500/10 blur-3xl" />
                        <div className="absolute inset-16 rounded-full bg-violet-500/10 blur-3xl" />

                        <motion.div animate={reduceMotion ? {} : { rotate: 360 }} transition={{ duration: 38, repeat: Infinity, ease: "linear" }} className="absolute inset-4 rounded-full border border-dashed border-amber-400/20" />
                        <motion.div animate={reduceMotion ? {} : { rotate: -360 }} transition={{ duration: 55, repeat: Infinity, ease: "linear" }} className="absolute inset-12 rounded-full border border-violet-400/20" />

                        <motion.div animate={reduceMotion ? {} : { rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} className="relative flex size-52 items-center justify-center rounded-full border border-white/10 bg-linear-to-br from-slate-700 via-slate-950 to-black shadow-[0_0_65px_rgba(245,158,11,0.12)] sm:size-64">
                            <div className="absolute inset-3 rounded-full border border-white/10" />
                            <div className="absolute inset-7 rounded-full border border-white/10" />
                            <div className="absolute inset-12 rounded-full border border-white/10" />
                            <div className="absolute inset-16 rounded-full border border-white/10" />
                            <div className="flex size-16 items-center justify-center rounded-full border border-amber-300/30 bg-linear-to-br from-amber-200 to-amber-600 shadow-[0_0_25px_rgba(251,191,36,0.35)] sm:size-20">
                                <FiMusic className="text-2xl text-slate-950 sm:text-3xl" />
                            </div>
                        </motion.div>

                        <motion.div animate={reduceMotion ? {} : { y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute z-10 flex size-24 items-center justify-center rounded-3xl border border-amber-300/30 bg-slate-900/95 shadow-[0_0_40px_rgba(245,158,11,0.2)] sm:size-28">
                            <FiHeadphones className="text-5xl text-amber-300 sm:text-6xl" />
                        </motion.div>

                        <motion.div animate={reduceMotion ? {} : { y: [0, -10, 0], rotate: [0, 8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute right-1 top-12 flex size-12 items-center justify-center rounded-2xl border border-amber-300/30 bg-slate-900 shadow-xl sm:right-0 sm:size-14">
                            <FiMusic className="text-2xl text-amber-300" />
                        </motion.div>

                        <motion.div animate={reduceMotion ? {} : { y: [0, 10, 0], rotate: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-12 left-0 flex size-12 items-center justify-center rounded-2xl border border-violet-400/30 bg-slate-900 shadow-xl sm:left-1 sm:size-14">
                            <FiDisc className="text-2xl text-violet-300" />
                        </motion.div>

                        <div className="absolute -bottom-1 flex h-8 items-center gap-1.5">
                            {[12, 22, 30, 18, 26, 12, 20].map((height, index) => (
                                <motion.span key={index} animate={reduceMotion ? {} : { scaleY: [0.5, 1.3, 0.5] }} transition={{ duration: 0.8 + index * 0.12, repeat: Infinity, ease: "easeInOut", delay: index * 0.08 }} style={{ height }} className={`w-1 origin-center rounded-full ${index % 2 === 0 ? "bg-amber-400" : "bg-violet-400"}`} />
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* MAIN CONTENT */}
            <div className="mx-auto max-w-7xl space-y-20 px-5 py-16 sm:px-8 sm:py-20 lg:space-y-28 lg:px-12">

                {/* WORKSPACE */}
                <motion.section {...sectionAnimation}>
                    <SectionHeading eyebrow="YOUR CREATIVE SPACE" title="Make something extraordinary." description="Everything you need to manage your music and keep your creative journey moving." />
                    <div className="grid gap-5 md:grid-cols-2">
                        {workspace.map((item) => {
                            const Icon = item.icon;
                            const gold = item.accent === "amber";
                            return (
                                <motion.button key={item.title} variants={fadeUp} whileHover={reduceMotion ? {} : { y: -6 }} whileTap={reduceMotion ? {} : { scale: 0.98 }} onClick={() => navigate(item.path)} className={`group relative flex min-h-52 cursor-pointer items-center gap-5 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:p-8 ${gold ? "hover:border-amber-400/30" : "hover:border-violet-400/30"}`}>
                                    <div className={`pointer-events-none absolute -right-12 -top-16 size-48 rounded-full blur-3xl transition-opacity group-hover:opacity-100 ${gold ? "bg-amber-500/10" : "bg-violet-500/10"}`} />
                                    <div className={`relative flex size-14 shrink-0 items-center justify-center rounded-2xl border sm:size-16 ${gold ? "border-amber-400/20 bg-amber-400/10 text-amber-300" : "border-violet-400/20 bg-violet-400/10 text-violet-300"}`}>
                                        <Icon className="text-2xl sm:text-3xl" />
                                    </div>
                                    <div className="relative min-w-0 flex-1">
                                        <p className={`text-[10px] font-bold tracking-[0.18em] sm:text-xs ${gold ? "text-amber-400" : "text-violet-300"}`}>{item.label}</p>
                                        <h3 className="mt-2 text-lg font-bold sm:text-xl">{item.title}</h3>
                                        <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">{item.description}</p>
                                    </div>
                                    <FiArrowUpRight className="relative shrink-0 text-xl text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.section>

                {/* CREATIVE JOURNEY */}
                <motion.section {...sectionAnimation}>
                    <SectionHeading eyebrow="THE CREATIVE PROCESS" title="From inspiration to discovery." description="Every great release begins with an idea. Make each step count." accent="violet" />
                    <div className="grid gap-5 md:grid-cols-3">
                        {journey.map((step) => {
                            const Icon = step.icon;
                            return (
                                <motion.div key={step.number} variants={fadeUp} whileHover={reduceMotion ? {} : { y: -5 }} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-6 transition-colors ${step.border} sm:p-7`}>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold tracking-[0.2em] text-slate-500">{step.number}</span>
                                        <Icon className={`text-xl ${step.color}`} />
                                    </div>
                                    <div className={`mt-8 flex size-14 items-center justify-center rounded-2xl ${step.background}`}>
                                        <Icon className={`text-2xl ${step.color}`} />
                                    </div>
                                    <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
                                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-amber-400 to-violet-400 transition-all duration-500 group-hover:w-full" />
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.section>

                {/* PUBLISHING CHECKLIST */}
                <motion.section initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55 }} className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-slate-900 to-slate-950 p-6 sm:p-9 lg:p-12">
                    <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-amber-500/5 blur-3xl" />
                    <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                        <div>
                            <div className="flex size-12 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                                <FiCheckCircle className="text-2xl" />
                            </div>
                            <p className="mt-6 text-[10px] font-bold tracking-[0.2em] text-amber-400 sm:text-xs">BEFORE YOU PUBLISH</p>
                            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Make every release count.</h2>
                            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">A little preparation goes a long way. Check off each detail as you get your next creation ready to share.</p>
                            <div className="mt-7 max-w-sm">
                                <div className="mb-2 flex items-center justify-between text-xs">
                                    <span className="font-semibold text-slate-300">Your preparation</span>
                                    <span className="font-bold tabular-nums text-amber-300">{completion}%</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                                    <motion.div animate={{ width: `${completion}%` }} transition={{ duration: 0.35 }} className="h-full rounded-full bg-linear-to-r from-amber-400 to-violet-400" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {checklist.map((item, index) => {
                                const isComplete = completed.includes(index);
                                return (
                                    <button key={item} onClick={() => toggleChecklist(index)} aria-pressed={isComplete} className={`flex w-full cursor-pointer items-center gap-4 rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${isComplete ? "border-amber-400/20 bg-amber-400/5" : "border-white/5 bg-slate-800/50 hover:border-white/15 hover:bg-slate-800"}`}>
                                        <span className={`flex size-7 shrink-0 items-center justify-center rounded-lg border transition ${isComplete ? "border-amber-300 bg-amber-300 text-slate-950" : "border-slate-600 bg-slate-900 text-transparent"}`}>
                                            <FiCheck className="text-sm" />
                                        </span>
                                        <span className={`flex-1 text-xs leading-6 transition sm:text-sm ${isComplete ? "text-slate-500 line-through" : "text-slate-300"}`}>{item}</span>
                                        {isComplete && <FiCheckCircle className="shrink-0 text-amber-300" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </motion.section>

                {/* CREATOR TIPS */}
                <motion.section {...sectionAnimation}>
                    <SectionHeading eyebrow="A LITTLE INSPIRATION" title="Grow beyond the music." description="Your sound is only one part of your story. Build your identity and keep moving forward." accent="violet" />
                    <div className="grid gap-5 md:grid-cols-3">
                        {tips.map((tip) => {
                            const Icon = tip.icon;
                            return (
                                <motion.div key={tip.title} variants={fadeUp} whileHover={reduceMotion ? {} : { y: -5 }} className="group rounded-2xl border border-white/10 bg-slate-900 p-6 transition-colors hover:border-violet-400/25 sm:p-7">
                                    <div className="flex size-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300 transition group-hover:bg-violet-400/15">
                                        <Icon className="text-xl" />
                                    </div>
                                    <h3 className="mt-6 font-bold sm:text-lg">{tip.title}</h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-400">{tip.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.section>

                {/* CLOSING */}
                <motion.section initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }} className="relative isolate overflow-hidden rounded-3xl border border-amber-400/15 bg-linear-to-br from-slate-900 via-slate-950 to-slate-950 px-6 py-14 text-center sm:px-10 sm:py-16 lg:px-12 lg:py-20">
                    <div className="pointer-events-none absolute -left-24 -top-24 -z-10 size-72 rounded-full bg-amber-500/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-28 -right-20 -z-10 size-72 rounded-full bg-violet-500/10 blur-3xl" />
                    <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                        <FiHeadphones className="text-3xl" />
                    </div>
                    <h2 className="mt-7 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">The world is ready<br /><span className="bg-linear-to-r from-amber-200 via-amber-300 to-violet-300 bg-clip-text text-transparent">for your sound.</span></h2>
                    <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">Keep creating, keep experimenting and keep sharing. Your next creation could become someone's new favorite.</p>
                    <button onClick={() => navigate("/artist/upload")} className="group mt-8 inline-flex cursor-pointer items-center gap-3 rounded-xl bg-linear-to-r from-amber-300 to-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/10 transition hover:-translate-y-0.5 hover:shadow-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
                        Start creating <FiArrowUpRight className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                    <div className="mt-10 flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.2em] text-slate-500 sm:text-xs">
                        <FiHeart className="text-amber-400" /> MADE FOR CREATORS
                    </div>
                </motion.section>
            </div>
        </main>
    );
}

export default Overview