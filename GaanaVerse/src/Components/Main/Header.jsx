import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaSearch } from "react-icons/fa";
import {
    FiBell,
    FiDownload,
    FiGrid,
    FiBarChart2,
    FiUpload,
    FiList,
    FiHeadphones,
} from "react-icons/fi";
import useAuth, { API } from "../../Context Api/AuthContext";
import toast from "react-hot-toast";
import Sidebar from "./Sidebar";
import SearchBar from "../Musics/SearchBar";
import logo from "../../assets/logo.png";

function Header() {
    const navigate = useNavigate();
    const { user, setUser } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const searchRef = useRef(null);
    const searchInputRef = useRef(null);
    const isArtist = user?.role === "artist";
    const username = user?.username || "User";

    const menuItems = isArtist
        ? [
            { name: "Overview", icon: FiGrid, path: "/artist" },
            { name: "Analytics", icon: FiBarChart2, path: "/artist/analytics" },
            { name: "Upload", icon: FiUpload, path: "/artist/upload" },
            { name: "Tracks", icon: FiList, path: "/artist/tracks" }
        ]
        : [
            { name: "Home", icon: FaHome, path: "/" },
            { name: "Library", icon: FiHeadphones, path: "/library" }
        ];

    useEffect(() => {
        if (mobileSearchOpen) {
            searchInputRef.current?.focus();
        }
    }, [mobileSearchOpen]);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (!searchRef.current?.contains(event.target)) {
                setSearchQuery("");
                setMobileSearchOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setSearchQuery("");
                setMobileSearchOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("touchstart", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("touchstart", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const closeSearch = () => {
        setSearchQuery("");
        setMobileSearchOpen(false);
    };

    const navigateTo = (path) => {
        closeSearch();
        setMenuOpen(false);
        navigate(path);
    };

    const handleLogout = async () => {
        try {
            const res = await API.post("/api/auth/logout");
            setUser(null);
            setMenuOpen(false);
            closeSearch();
            toast.success(res?.data?.message || "Logged out successfully");
            navigate("/login", { replace: true });
        } catch (err) {
            toast.error(err?.response?.data?.message || "Logout failed");
        }
    };

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090B18]/95 text-white shadow-lg shadow-black/20 backdrop-blur-xl">
                <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">

                    {/* Brand */}
                    <button
                        type="button"
                        onClick={() => navigateTo("/")}
                        aria-label="Go to home"
                        className="group flex shrink-0 cursor-pointer items-center gap-2 rounded-xl sm:gap-3"
                    >
                        <div className="flex size-10 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/30 bg-[#101629] transition duration-300 group-hover:border-cyan-400/70 sm:size-11">
                            <img
                                src={logo}
                                alt="GaanaVerse"
                                className="size-full object-contain p-1.5"
                            />
                        </div>

                        <div className="text-left">
                            <h1 className="bg-linear-to-r from-[#F5E6C5] via-[#D8BC82] to-[#B9A7F5] bg-clip-text text-lg font-extrabold tracking-wide text-transparent sm:text-xl lg:text-2xl">
                                GaanaVerse
                            </h1>

                            {isArtist && (
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-400">
                                    For Artists
                                </p>
                            )}
                        </div>
                    </button>

                    {/* Artist Navigation */}
                    {isArtist && (
                        <nav className="hidden items-center gap-1 rounded-2xl border border-white/5 bg-slate-900/70 p-1.5 shadow-lg shadow-black/10 lg:flex">
                            {menuItems.map(({ name, icon: Icon, path }) => (
                                <NavLink
                                    key={name}
                                    to={path}
                                    end={path === "/artist"}
                                    onClick={() => {
                                        setMenuOpen(false);
                                        closeSearch();
                                    }}
                                    className={({ isActive }) =>
                                        `group relative flex cursor-pointer items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${isActive
                                            ? "bg-violet-500/15 text-violet-200 shadow-sm shadow-violet-950/20"
                                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <Icon
                                                size={17}
                                                strokeWidth={isActive ? 2.5 : 2}
                                                className={`shrink-0 transition-all duration-200 ${isActive
                                                        ? "text-violet-300"
                                                        : "text-slate-500 group-hover:scale-110 group-hover:text-violet-300"
                                                    }`}
                                            />

                                            <span>{name}</span>

                                            {isActive && (
                                                <span className="absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-linear-to-r from-violet-400 to-fuchsia-400" />
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </nav>
                    )}

                    {/* Listener Search */}
                    {!isArtist && (
                        <div
                            ref={searchRef}
                            className="relative mx-auto hidden w-full max-w-xl md:block"
                        >
                            <div className="group flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 transition hover:border-cyan-400/30 focus-within:border-cyan-400/50 sm:gap-3">
                                <FaSearch
                                    size={16}
                                    className="shrink-0 text-slate-500 transition group-focus-within:text-cyan-400"
                                />

                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder="Search your favourite musics..."
                                    aria-label="Search music"
                                    autoComplete="off"
                                    className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                                />
                            </div>

                            <SearchBar
                                searchQuery={searchQuery}
                                onSelect={closeSearch}
                            />
                        </div>
                    )}

                    {/* Header Actions */}
                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                        {!isArtist && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => toast("Install app feature coming soon!")}
                                    className="hidden cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-zinc-400 transition hover:bg-white/5 hover:text-[#D8BC82] xl:flex"
                                >
                                    <FiDownload size={18} />
                                    Install App
                                </button>

                                <button
                                    type="button"
                                    onClick={() => navigateTo("/notifications")}
                                    aria-label="Notifications"
                                    title="Notifications"
                                    className="hidden cursor-pointer rounded-full p-3 text-zinc-400 transition hover:bg-cyan-500/10 hover:text-cyan-300 sm:flex"
                                >
                                    <FiBell size={20} />
                                </button>
                            </>
                        )}

                        {/* Profile */}
                        <button
                            type="button"
                            onClick={() => setMenuOpen(true)}
                            aria-label="Open profile menu"
                            aria-expanded={menuOpen}
                            title={username}
                            className={`flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-linear-to-br ${isArtist
                                ? "from-violet-500 via-fuchsia-500 to-pink-500"
                                : "from-cyan-400 via-blue-500 to-indigo-500"
                                } text-base font-bold text-white shadow-md transition duration-200 hover:scale-105 sm:size-11`}
                        >
                            {username.charAt(0).toUpperCase()}
                        </button>
                    </div>
                </div>
            </header>

            {/* Existing Sidebar - unchanged */}
            <Sidebar
                isOpen={menuOpen}
                onClose={() => setMenuOpen(false)}
                user={user}
                onLogout={handleLogout}
            />
        </>
    );
}

export default Header