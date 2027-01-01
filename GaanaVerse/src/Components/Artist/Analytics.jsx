import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
    FiActivity,
    FiArrowUpRight,
    FiBarChart2,
    FiCalendar,
    FiDisc,
    FiHeadphones,
    FiMusic,
    FiRadio,
    FiTrendingUp,
    FiUploadCloud,
    FiUsers,
    FiPlayCircle,
    FiChevronRight,
    FiClock
} from "react-icons/fi";
import useAuth from "../../Context Api/AuthContext";
import useFetch from "../../Custom Hooks/useFetch";
import musicIcon from "../../assets/icon.png";

const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
};

const formatMonth = (date) => date.toLocaleDateString("en-IN", { month: "short" });

const StatCard = ({ title, value, description, icon: Icon, accent }) => {
    const styles = {
        violet: {
            icon: "bg-violet-500/10 text-violet-400 ring-violet-400/10",
            border: "hover:border-violet-400/30",
            line: "from-violet-500 to-violet-400",
            value: "group-hover:text-violet-300"
        },
        cyan: {
            icon: "bg-cyan-500/10 text-cyan-400 ring-cyan-400/10",
            border: "hover:border-cyan-400/30",
            line: "from-cyan-500 to-cyan-400",
            value: "group-hover:text-cyan-300"
        },
        fuchsia: {
            icon: "bg-fuchsia-500/10 text-fuchsia-400 ring-fuchsia-400/10",
            border: "hover:border-fuchsia-400/30",
            line: "from-fuchsia-500 to-fuchsia-400",
            value: "group-hover:text-fuchsia-300"
        },
        amber: {
            icon: "bg-amber-500/10 text-amber-400 ring-amber-400/10",
            border: "hover:border-amber-400/30",
            line: "from-amber-500 to-amber-400",
            value: "group-hover:text-amber-300"
        }
    };

    const style = styles[accent];

    return (
        <div className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition duration-300 ${style.border}`}>
            <div className={`absolute inset-x-0 top-0 h-0.5 bg-linear-to-r ${style.line} opacity-70`} />

            <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${style.icon}`}>
                    <Icon size={20} />
                </div>
                <FiArrowUpRight className="text-lg text-slate-600 transition group-hover:text-white" />
            </div>

            <div className="mt-7">
                <p className={`text-3xl font-bold tracking-tight text-white transition ${style.value}`}>
                    {value}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-slate-200">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
            </div>
        </div>
    );
};

function Analytics() {
    const navigate = useNavigate();
    const { user, loading: authLoading } = useAuth();
    const [music, loading, error] = useFetch("/api/music");

    const allMusic = Array.isArray(music) ? music : [];
    const userId = user?._id || user?.id;

    const artistMusic = useMemo(() => {
        return allMusic.filter((track) => {
            const artist = track?.artist;
            const artistId = typeof artist === "string" ? artist : artist?._id || artist?.id;

            return userId && artistId && String(artistId) === String(userId);
        });
    }, [allMusic, userId]);

    const analytics = useMemo(() => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();

        const datedTracks = artistMusic
            .filter((track) => track.createdAt && !Number.isNaN(new Date(track.createdAt).getTime()))
            .map((track) => ({
                ...track,
                uploadDate: new Date(track.createdAt)
            }));

        const thisMonth = datedTracks.filter((track) =>
            track.uploadDate.getMonth() === currentMonth &&
            track.uploadDate.getFullYear() === currentYear
        );

        const last30Days = datedTracks.filter((track) => {
            const difference = now.getTime() - track.uploadDate.getTime();
            return difference >= 0 && difference <= 30 * 24 * 60 * 60 * 1000;
        });

        const monthlyReleases = Array.from({ length: 6 }, (_, index) => {
            const date = new Date(currentYear, currentMonth - (5 - index), 1);

            const count = datedTracks.filter((track) =>
                track.uploadDate.getMonth() === date.getMonth() &&
                track.uploadDate.getFullYear() === date.getFullYear()
            ).length;

            return {
                month: formatMonth(date),
                count
            };
        });

        const maxReleases = Math.max(...monthlyReleases.map((item) => item.count), 1);

        const recentTracks = [...artistMusic]
            .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
            .slice(0, 5);

        return {
            total: artistMusic.length,
            thisMonth: thisMonth.length,
            last30Days: last30Days.length,
            datedCount: datedTracks.length,
            monthlyReleases,
            maxReleases,
            recentTracks
        };
    }, [artistMusic]);

    if (authLoading || loading) {
        return (
            <main className="flex min-h-[65vh] items-center justify-center bg-slate-950 px-5 text-white">
                <div className="text-center">
                    <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-2 border-violet-400/20 border-t-violet-400" />
                    <p className="text-sm font-semibold text-slate-200">Preparing your studio</p>
                    <p className="mt-2 text-xs text-slate-500">Getting your music insights ready...</p>
                </div>
            </main>
        );
    }

    if (error || !user) {
        return (
            <main className="flex min-h-[65vh] items-center justify-center bg-slate-950 px-5 text-white">
                <div className="max-w-sm text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/10 bg-violet-500/10 text-violet-400">
                        <FiBarChart2 size={28} />
                    </div>
                    <h2 className="text-2xl font-bold">Analytics unavailable</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        We couldn't load your music data. Please try again.
                    </p>
                    <button
                        type="button"
                        onClick={() => navigate("/artist")}
                        className="mt-6 cursor-pointer rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-violet-400/30 hover:bg-violet-500/10 hover:text-white"
                    >
                        Back to dashboard
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-[70vh] overflow-hidden bg-slate-950 px-4 py-8 text-white sm:px-7 sm:py-10 lg:px-10 lg:py-12">
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <section className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-violet-400">
                            <FiActivity size={15} />
                            ARTIST STUDIO
                        </div>
                        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                            Analytics<span className="text-violet-400">.</span>
                        </h1>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                            Your creative progress, music catalogue and release activity at a glance.
                        </p>
                    </div>
                </section>

                {/* Hero */}
                <section className="relative mb-10 overflow-hidden rounded-3xl border border-violet-400/15 bg-linear-to-br from-slate-900 via-slate-900 to-violet-950/40 p-6 sm:p-9 lg:p-10">
                    <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-violet-400/10" />
                    <div className="pointer-events-none absolute -bottom-32 right-20 h-72 w-72 rounded-full border border-fuchsia-400/10" />

                    <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                        <div className="max-w-2xl">
                            <div className="mb-5 flex items-center gap-2 text-xs font-bold tracking-widest text-violet-400">
                                <FiRadio size={15} />
                                YOUR CREATOR SPACE
                            </div>

                            <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                Make music.
                                <span className="block bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                                    Make an impact.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                                Welcome back, <span className="font-semibold text-white">{user.username || "Artist"}</span>.
                                Keep creating, keep releasing and let your music find its audience.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/artist/upload")}
                            className="group flex w-fit shrink-0 cursor-pointer items-center gap-3 rounded-xl bg-linear-to-r from-violet-600 to-fuchsia-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-950/30 transition hover:from-violet-500 hover:to-fuchsia-500"
                        >
                            <FiUploadCloud size={18} />
                            Upload new music
                            <FiArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={16} />
                        </button>
                    </div>

                    <div className="relative mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/10 pt-5">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <FiDisc className="text-violet-400" size={15} />
                            <span><strong className="text-white">{analytics.total}</strong> total releases</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <FiCalendar className="text-cyan-400" size={15} />
                            <span><strong className="text-white">{analytics.datedCount ? analytics.thisMonth : "—"}</strong> this month</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <FiTrendingUp className="text-fuchsia-400" size={15} />
                            <span><strong className="text-white">{analytics.datedCount ? analytics.last30Days : "—"}</strong> in the last 30 days</span>
                        </div>
                    </div>
                </section>

                {/* Catalogue Overview */}
                <section className="mb-10">
                    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <p className="mb-2 text-xs font-bold tracking-widest text-violet-400">AT A GLANCE</p>
                            <h2 className="text-xl font-bold text-white sm:text-2xl">Catalogue overview</h2>
                            <p className="mt-1 text-sm text-slate-500">A closer look at your music collection.</p>
                        </div>
                        <span className="w-fit rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold tracking-wider text-slate-500">
                            ALL TIME
                        </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <StatCard title="Total releases" value={analytics.total} description="Tracks in your artist catalogue." icon={FiDisc} accent="violet" />
                        <StatCard title="This month" value={analytics.datedCount ? analytics.thisMonth : "—"} description={analytics.datedCount ? "Releases added this month." : "Upload dates are unavailable."} icon={FiCalendar} accent="cyan" />
                        <StatCard title="Last 30 days" value={analytics.datedCount ? analytics.last30Days : "—"} description={analytics.datedCount ? "Recently added releases." : "Upload dates are unavailable."} icon={FiTrendingUp} accent="fuchsia" />
                        <StatCard title="Catalogue status" value={analytics.total > 0 ? "Active" : "Empty"} description={analytics.total > 0 ? "Your catalogue is ready to grow." : "Your first release starts here."} icon={FiRadio} accent="amber" />
                    </div>
                </section>

                {/* Analytics Panels */}
                <section className="mb-10 grid gap-5 lg:grid-cols-2">

                    {/* Release Activity */}
                    <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 sm:p-7">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <div className="mb-3 flex items-center gap-2 text-violet-400">
                                    <FiActivity size={16} />
                                    <span className="text-xs font-bold tracking-widest">RELEASE ACTIVITY</span>
                                </div>
                                <h2 className="text-xl font-bold">Your release history</h2>
                                <p className="mt-1 text-xs text-slate-500">Monthly catalogue growth</p>
                            </div>
                            <div className="rounded-xl border border-violet-400/10 bg-violet-400/10 p-3 text-violet-400">
                                <FiBarChart2 size={20} />
                            </div>
                        </div>

                        {analytics.datedCount > 0 ? (
                            <>
                                <div className="mt-9 flex h-52 items-end gap-3 sm:gap-5">
                                    {analytics.monthlyReleases.map((item, index) => {
                                        const height = item.count ? Math.max((item.count / analytics.maxReleases) * 100, 8) : 3;
                                        const isCurrent = index === 5;

                                        return (
                                            <div key={`${item.month}-${index}`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3">
                                                <span className="text-xs font-bold tabular-nums text-slate-300">{item.count || ""}</span>
                                                <div className="flex h-full w-full items-end justify-center">
                                                    <div
                                                        className={`w-full max-w-12 rounded-t-xl transition-colors duration-300 ${isCurrent ? "bg-linear-to-t from-violet-600 to-fuchsia-400 shadow-lg shadow-violet-950/30" : "bg-slate-700 hover:bg-violet-500/60"}`}
                                                        style={{ height: `${height}%` }}
                                                        title={`${item.count} releases in ${item.month}`}
                                                    />
                                                </div>
                                                <span className={`text-xs font-semibold ${isCurrent ? "text-fuchsia-400" : "text-slate-500"}`}>
                                                    {item.month}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4 text-xs text-slate-500">
                                    <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
                                    Current month
                                    <span className="ml-auto">{analytics.datedCount} dated releases</span>
                                </div>
                            </>
                        ) : (
                            <div className="mt-8 flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-slate-950/40 px-5 text-center">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                                    <FiCalendar size={22} />
                                </div>
                                <p className="text-sm font-semibold text-slate-200">Your timeline starts here</p>
                                <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">
                                    Upload dates aren't available in your current music records. Enable timestamps in your music schema to populate this chart.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Audience Insights */}
                    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-5 sm:p-7">
                        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-cyan-400/10" />

                        <div className="relative">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="mb-3 flex items-center gap-2 text-cyan-400">
                                        <FiUsers size={16} />
                                        <span className="text-xs font-bold tracking-widest">AUDIENCE INSIGHTS</span>
                                    </div>
                                    <h2 className="text-xl font-bold">Know your listeners</h2>
                                    <p className="mt-1 text-xs text-slate-500">Your music's reach and engagement</p>
                                </div>
                                <div className="rounded-xl border border-cyan-400/10 bg-cyan-400/10 p-3 text-cyan-400">
                                    <FiHeadphones size={20} />
                                </div>
                            </div>

                            <div className="mt-8 rounded-2xl border border-cyan-400/10 bg-linear-to-br from-cyan-500/10 via-slate-950/50 to-violet-500/10 p-5">
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                                        <FiHeadphones size={23} />
                                    </div>
                                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-400">
                                        Coming soon
                                    </span>
                                </div>

                                <h3 className="mt-5 text-lg font-bold">Your audience story is next.</h3>
                                <p className="mt-2 text-xs leading-6 text-slate-400">
                                    Connect streaming analytics to discover your total plays, unique listeners and audience activity.
                                </p>

                                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-cyan-400">
                                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                                    AWAITING STREAM DATA
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3">
                                <div className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
                                    <FiPlayCircle className="mb-3 text-slate-500" size={19} />
                                    <p className="text-sm font-semibold text-slate-200">Total plays</p>
                                    <p className="mt-1 text-xs text-slate-500">Not connected</p>
                                </div>
                                <div className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
                                    <FiUsers className="mb-3 text-slate-500" size={19} />
                                    <p className="text-sm font-semibold text-slate-200">Listeners</p>
                                    <p className="mt-1 text-xs text-slate-500">Not connected</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Recent Releases */}
                <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70">
                    <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:p-7">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-fuchsia-400">
                                <FiMusic size={16} />
                                <span className="text-xs font-bold tracking-widest">YOUR MUSIC</span>
                            </div>
                            <h2 className="text-xl font-bold">Recent releases</h2>
                            <p className="mt-1 text-xs text-slate-500">The latest additions to your catalogue</p>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/artist/tracks")}
                            className="group flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-fuchsia-400/30 hover:bg-fuchsia-500/10 hover:text-white"
                        >
                            Explore catalogue
                            <FiArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={15} />
                        </button>
                    </div>

                    {analytics.recentTracks.length > 0 ? (
                        <div className="divide-y divide-white/5 px-5 sm:px-7">
                            {analytics.recentTracks.map((track, index) => (
                                <div key={track._id} className="group flex items-center gap-3 py-4 sm:gap-5">
                                    <span className="hidden w-5 text-xs font-bold tabular-nums text-slate-600 sm:block">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-800 p-2">
                                        <img src={musicIcon} alt="Track artwork" className="h-full w-full object-contain" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="wrap-break-word text-sm font-semibold text-slate-200 transition group-hover:text-white">
                                            {track.title || "Untitled track"}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">{user.username || "Artist"}</p>
                                    </div>

                                    <div className="hidden items-center gap-2 text-xs text-slate-500 sm:flex">
                                        <FiClock size={13} />
                                        {formatDate(track.createdAt)}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => navigate(`/artist/track/${track._id}`)}
                                        aria-label={`Open ${track.title || "track"}`}
                                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-transparent text-slate-500 transition hover:border-violet-400/20 hover:bg-violet-500/10 hover:text-violet-400"
                                    >
                                        <FiChevronRight size={19} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center px-5 py-14 text-center">
                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                                <FiMusic size={25} />
                            </div>
                            <h3 className="text-sm font-bold text-slate-200">Your catalogue is waiting</h3>
                            <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">
                                Your uploaded tracks will appear here. Start building your music collection.
                            </p>
                            <button
                                type="button"
                                onClick={() => navigate("/artist/upload")}
                                className="mt-5 flex cursor-pointer items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-violet-500"
                            >
                                <FiUploadCloud size={15} />
                                Upload your first track
                            </button>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default Analytics