import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import {
    FiX,
    FiUser,
    FiLogOut,
    FiHome,
    FiSearch,
    FiBell,
    FiGrid,
    FiMusic,
    FiBarChart2,
    FiUpload,
    FiList,
    FiHeadphones,
    FiChevronRight
} from "react-icons/fi";

const artistMenu = [
    { label: "Overview", path: "/artist", icon: FiGrid, end: true },
    { label: "Analytics", path: "/artist/analytics", icon: FiBarChart2 },
    { label: "Upload Music", path: "/artist/upload", icon: FiUpload },
    { label: "Manage Tracks", path: "/artist/tracks", icon: FiList }
];

const listenerMenu = [
    { label: "Home", path: "/", icon: FiHome, end: true },
    { label: "Search", path: "/search", icon: FiSearch },
    { label: "Your Library", path: "/library", icon: FiMusic },
    { label: "Notifications", path: "/notifications", icon: FiBell }
];

const themes = {
    artist: {
        accent: "text-fuchsia-300",
        iconBg: "border-fuchsia-400/15 bg-fuchsia-400/10 text-fuchsia-300",
        avatar: "from-violet-500 via-fuchsia-500 to-pink-500",
        active: "border-fuchsia-400/20 bg-fuchsia-400/10 text-fuchsia-300",
        hover: "hover:border-fuchsia-400/10 hover:bg-fuchsia-400/5 hover:text-fuchsia-300",
        indicator: "bg-fuchsia-400",
        icon: FiMusic,
        role: "Artist"
    },
    listener: {
        accent: "text-cyan-300",
        iconBg: "border-cyan-400/15 bg-cyan-400/10 text-cyan-300",
        avatar: "from-cyan-400 via-blue-500 to-indigo-500",
        active: "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
        hover: "hover:border-cyan-400/10 hover:bg-cyan-400/5 hover:text-cyan-300",
        indicator: "bg-cyan-400",
        icon: FiHeadphones,
        role: "Listener"
    }
};

function Sidebar({ isOpen, onClose, user, onLogout }) {
    const navigate = useNavigate();
    const reduceMotion = useReducedMotion();

    const isArtist = user?.role === "artist";
    const username = user?.username || "User";
    const theme = isArtist ? themes.artist : themes.listener;
    const BrandIcon = theme.icon;
    const menuItems = isArtist ? artistMenu : listenerMenu;

    // Prevent background scrolling while the sidebar is open.
    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    const handleProfile = () => {
        navigate(isArtist ? "/artist/profile" : "/profile");
        onClose();
    };

    const handleLogout = () => {
        onClose();
        onLogout();
    };

    const animationTransition = reduceMotion
        ? { duration: 0 }
        : { duration: 0.22, ease: "easeOut" };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* BACKDROP */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.15 }}
                        onClick={onClose}
                        className="fixed inset-0 z-40 bg-black/70"
                        aria-hidden="true"
                    />

                    {/* SIDEBAR */}
                    <motion.aside
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={animationTransition}
                        className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-full flex-col overflow-hidden border-r border-white/10 bg-linear-to-b from-slate-950 via-slate-950 to-slate-900 shadow-2xl will-change-transform"
                        aria-label="Main navigation"
                    >
                        {/* BRAND HEADER */}
                        <div className="flex shrink-0 items-center justify-between border-b border-white/5 px-5 py-5">
                            <div className="flex min-w-0 items-center gap-3">
                                <div className={`flex size-11 shrink-0 items-center justify-center rounded-xl border ${theme.iconBg}`}>
                                    <BrandIcon size={23} />
                                </div>

                                <div className="min-w-0">
                                    <h2 className="text-base font-bold tracking-tight text-white">
                                        Gaana<span className={theme.accent}>Verse</span>
                                    </h2>
                                    <p className="mt-0.5 text-xs text-slate-500">
                                        {isArtist ? "Your Creative Space" : "Your Universe. Your Music."}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close sidebar"
                                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                            >
                                <FiX size={20} />
                            </button>
                        </div>

                        {/* USER PROFILE */}
                        <div className="shrink-0 border-b border-white/5 p-5">
                            <button
                                type="button"
                                onClick={handleProfile}
                                className="group flex w-full cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-left transition-colors hover:border-white/15 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                            >
                                <div className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br ${theme.avatar} text-lg font-bold text-white`}>
                                    {username.charAt(0).toUpperCase()}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-white">
                                        {username}
                                    </p>
                                    <p className={`mt-1 text-xs font-medium ${theme.accent}`}>
                                        {theme.role}
                                    </p>
                                </div>

                                <FiChevronRight className="shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-white" size={18} />
                            </button>
                        </div>

                        {/* NAVIGATION */}
                        <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6">
                            <p className={`mb-4 px-3 text-xs font-bold tracking-widest ${theme.accent}`}>
                                {isArtist ? "CREATOR STUDIO" : "EXPLORE"}
                            </p>

                            <div className="space-y-1.5">
                                {menuItems.map(({ label, path, icon: Icon, end }) => (
                                    <NavLink
                                        key={path}
                                        to={path}
                                        end={end}
                                        onClick={onClose}
                                        className={({ isActive }) => `group relative flex items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 ${isActive ? theme.active : `border-transparent text-slate-400 ${theme.hover}`}`}
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <span className={`absolute inset-y-2 left-0 w-1 rounded-r-full ${isActive ? theme.indicator : "bg-transparent"}`} />

                                                <Icon
                                                    size={19}
                                                    className={`relative shrink-0 transition-colors ${isActive ? theme.accent : "text-slate-500 group-hover:text-current"}`}
                                                />

                                                <span className="flex-1">{label}</span>

                                                {isActive && (
                                                    <span className={`size-1.5 shrink-0 rounded-full ${theme.indicator}`} />
                                                )}
                                            </>
                                        )}
                                    </NavLink>
                                ))}
                            </div>
                        </nav>

                        {/* FOOTER */}
                        <div className="shrink-0 border-t border-white/5 p-4">
                            <button
                                type="button"
                                onClick={handleProfile}
                                className={`group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-slate-400 transition-colors ${theme.hover}`}
                            >
                                <FiUser size={19} className="shrink-0 transition-transform group-hover:scale-110" />
                                Account Settings
                            </button>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="group mt-1 flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/40"
                            >
                                <FiLogOut size={19} className="shrink-0 transition-transform group-hover:translate-x-1" />
                                Sign Out
                            </button>

                            <div className="mt-4 border-t border-white/5 px-3 pt-4">
                                <p className={`text-xs font-black tracking-widest ${theme.accent}`}>
                                    GAANAVERSE
                                </p>
                                <p className="mt-1 text-[10px] font-medium tracking-wider text-slate-500">
                                    MUSIC. CREATIVITY. CONNECTION.
                                </p>
                            </div>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}

export default Sidebar