import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
    FiLoader,
    FiAlertCircle,
    FiSearch
} from "react-icons/fi";
import useFetch from "../../Custom Hooks/useFetch";
import musicIcon from "../../assets/icon.png"

function SearchBar({ searchQuery, onSelect }) {
    const navigate = useNavigate();

    const [music, loading, error] = useFetch("/api/music");

    const filteredMusics = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query || !Array.isArray(music)) return [];

        return music
            .filter((track) => {
                const title = track.title?.toLowerCase() || "";
                const artist = track.artist?.username?.toLowerCase() || "";

                return title.includes(query) || artist.includes(query);
            })
            .slice(0, 6);
    }, [music, searchQuery]);

    if (!searchQuery.trim()) return null;

    const handleSelect = (track) => {
        navigate(`/music/${track._id}`);
        onSelect?.(track);
    };

    return (
        <div
            id="music-suggestions"
            role="listbox"
            aria-label="Music suggestions"
            className="absolute left-0 top-full z-50 mt-3 max-h-96 w-full overflow-y-auto rounded-2xl border border-white/10 bg-slate-900 p-2 shadow-2xl shadow-black/40"
        >
            {/* Heading */}
            <div className="flex items-center justify-between px-3 py-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Search Results
                </p>

                {!loading && !error && filteredMusics.length > 0 && (
                    <span className="text-xs text-slate-500">
                        {filteredMusics.length} results
                    </span>
                )}
            </div>

            {/* Loading */}
            {loading && (
                <div className="flex items-center justify-center gap-3 px-4 py-7 text-sm text-slate-400">
                    <FiLoader className="animate-spin text-cyan-400" />
                    Finding your music...
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="flex flex-col items-center gap-2 px-4 py-7 text-center">
                    <FiAlertCircle size={22} className="text-red-400" />

                    <p className="text-sm font-medium text-slate-300">
                        Couldn't load music
                    </p>

                    <p className="text-xs text-slate-500">
                        Please try again later.
                    </p>
                </div>
            )}

            {/* No Results */}
            {!loading && !error && filteredMusics.length === 0 && (
                <div className="flex flex-col items-center gap-2 px-4 py-7 text-center">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-slate-800 text-slate-500">
                        <FiSearch size={20} />
                    </div>

                    <p className="text-sm font-semibold text-slate-300">
                        No music found
                    </p>

                    <p className="text-xs text-slate-500">
                        Try another song title or artist name.
                    </p>
                </div>
            )}

            {/* Music Suggestions */}
            {!loading && !error && filteredMusics.length > 0 && (
                <div className="space-y-1">
                    {filteredMusics.map((track) => (
                        <button
                            key={track._id}
                            type="button"
                            role="option"
                            aria-selected="false"
                            onClick={() => handleSelect(track)}
                            className="group flex w-full cursor-pointer items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition duration-200 hover:border-cyan-400/10 hover:bg-cyan-400/10 focus-visible:border-cyan-400/30 focus-visible:bg-cyan-400/10 focus-visible:outline-none"
                        >
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-cyan-400 transition group-hover:bg-cyan-400/10">
                                <img src={musicIcon} alt="GaanaVerse Icon" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-slate-200 transition group-hover:text-cyan-300">
                                    {track.title}
                                </p>

                                <p className="mt-1 truncate text-xs text-slate-500">
                                    {track.artist?.username || "Unknown Artist"}
                                </p>
                            </div>

                            <span className="shrink-0 text-xs font-medium text-slate-500 transition group-hover:text-cyan-400">
                                Play
                            </span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SearchBar