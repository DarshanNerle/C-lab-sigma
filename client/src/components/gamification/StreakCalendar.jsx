import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Trophy, Calendar, Zap, Sparkles, TrendingUp, Info } from 'lucide-react';
import useGameStore from '../../store/useGameStore';
import { soundManager } from '../../utils/soundManager';
import GlassCard from '../ui/GlassCard';

export default function StreakCalendar() {
    const { activityLog, currentStreak, longestStreak, recordActivity, addXP } = useGameStore();
    const [justLogged, setJustLogged] = useState(false);
    const [animationKey, setAnimationKey] = useState(0);

    // Generate contribution calendar grid (53 weeks, aligned to Sunday)
    const calendarWeeks = useMemo(() => {
        const today = new Date();
        const startDate = new Date(today);
        startDate.setDate(today.getDate() - 364); // 52 weeks ago
        
        // Align startDate to Sunday of that week
        const startDay = startDate.getDay();
        startDate.setDate(startDate.getDate() - startDay);

        const weeks = [];
        let currentWeek = [];
        const tempDate = new Date(startDate);

        while (tempDate <= today || currentWeek.length > 0) {
            const dateStr = tempDate.toISOString().split('T')[0];
            const count = activityLog?.[dateStr] || 0;
            
            // Determine Github-like activity level
            let level = 0;
            if (count > 0 && count <= 2) level = 1;
            else if (count > 2 && count <= 4) level = 2;
            else if (count > 4 && count <= 6) level = 3;
            else if (count > 6) level = 4;

            // If tempDate is actually past today, pad it with null
            if (tempDate > today) {
                currentWeek.push(null);
            } else {
                currentWeek.push({
                    date: new Date(tempDate),
                    dateStr,
                    count,
                    level
                });
            }

            if (currentWeek.length === 7) {
                weeks.push(currentWeek);
                currentWeek = [];
            }

            tempDate.setDate(tempDate.getDate() + 1);
            if (tempDate > today && currentWeek.length === 0) {
                break;
            }
        }
        return weeks;
    }, [activityLog]);

    // Calculate total contributions over the 365 days
    const totalContributions = useMemo(() => {
        let total = 0;
        calendarWeeks.forEach((week) => {
            week.forEach((day) => {
                if (day) total += day.count;
            });
        });
        return total;
    }, [calendarWeeks]);

    // Generate month labels matched to their starting week index
    const monthLabels = useMemo(() => {
        const labels = [];
        let lastMonth = -1;
        calendarWeeks.forEach((week, index) => {
            const firstValidDay = week.find((day) => day !== null);
            if (firstValidDay) {
                const month = firstValidDay.date.getMonth();
                if (month !== lastMonth) {
                    labels.push({
                        name: firstValidDay.date.toLocaleString('default', { month: 'short' }),
                        index
                    });
                    lastMonth = month;
                }
            }
        });
        return labels;
    }, [calendarWeeks]);

    // Helper to format date strings for tooltips
    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const d = new Date(dateStr + 'T00:00:00');
        return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    };

    // Helper to fetch colors based on contribution level
    const getColorClass = (level) => {
        switch (level) {
            case 1:
                return 'bg-emerald-500/20 border border-emerald-500/10 text-emerald-300 hover:bg-emerald-500/35 hover:scale-125';
            case 2:
                return 'bg-emerald-500/40 border border-emerald-500/20 text-emerald-200 hover:bg-emerald-500/55 hover:scale-125';
            case 3:
                return 'bg-emerald-500/75 border border-emerald-400/30 text-emerald-100 hover:bg-emerald-500/90 hover:scale-125';
            case 4:
                return 'bg-emerald-400 border border-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.7)] text-white hover:bg-emerald-300 hover:scale-125';
            default:
                return 'bg-slate-800/40 border border-white/5 hover:bg-slate-800/80 hover:border-white/10';
        }
    };

    // Interactive custom simulated Practice logger
    const handleSimulatePractice = () => {
        recordActivity(1);
        addXP(25); // Gives +25 XP
        try {
            soundManager.play('success');
        } catch (e) {}

        setJustLogged(true);
        setAnimationKey((prev) => prev + 1);
        setTimeout(() => setJustLogged(false), 2000);
    };

    return (
        <div className="space-y-6">
            {/* STREAK SUMMARY PANEL */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {/* Current Streak */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-orange-500/20 bg-slate-950/40 p-5 backdrop-blur-xl shadow-lg"
                >
                    <div className="absolute right-0 top-0 h-16 w-16 bg-orange-500/10 blur-[30px] rounded-full pointer-events-none" />
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                            <Flame className={`h-6 w-6 ${currentStreak > 0 ? 'animate-pulse' : ''}`} />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400">Current Streak</p>
                            <h3 className="font-mono text-2xl font-black text-white flex items-center gap-1.5 mt-0.5">
                                {currentStreak} <span className="text-xs text-orange-400 font-semibold">Days</span>
                            </h3>
                        </div>
                    </div>
                </motion.div>

                {/* Longest Streak */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-slate-950/40 p-5 backdrop-blur-xl shadow-lg"
                >
                    <div className="absolute right-0 top-0 h-16 w-16 bg-yellow-500/10 blur-[30px] rounded-full pointer-events-none" />
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-400">
                            <Trophy className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400">Longest Streak</p>
                            <h3 className="font-mono text-2xl font-black text-white flex items-center gap-1.5 mt-0.5">
                                {longestStreak} <span className="text-xs text-yellow-400 font-semibold">Days</span>
                            </h3>
                        </div>
                    </div>
                </motion.div>

                {/* Total Practice Days */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-slate-950/40 p-5 backdrop-blur-xl shadow-lg"
                >
                    <div className="absolute right-0 top-0 h-16 w-16 bg-cyan-500/10 blur-[30px] rounded-full pointer-events-none" />
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                            <Calendar className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400">Active Days</p>
                            <h3 className="font-mono text-2xl font-black text-white flex items-center gap-1.5 mt-0.5">
                                {Object.keys(activityLog || {}).length}{' '}
                                <span className="text-xs text-cyan-400 font-semibold">Days</span>
                            </h3>
                        </div>
                    </div>
                </motion.div>

                {/* Total Contributions */}
                <motion.div
                    whileHover={{ y: -4 }}
                    className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-slate-950/40 p-5 backdrop-blur-xl shadow-lg"
                >
                    <div className="absolute right-0 top-0 h-16 w-16 bg-indigo-500/10 blur-[30px] rounded-full pointer-events-none" />
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                            <Zap className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400">Total Practice</p>
                            <h3 className="font-mono text-2xl font-black text-white flex items-center gap-1.5 mt-0.5">
                                {totalContributions}{' '}
                                <span className="text-xs text-indigo-400 font-semibold">Actions</span>
                            </h3>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* CONTRIBUTION GRAPH BOARD */}
            <div className="rounded-3xl border border-white/10 bg-slate-950/30 p-6 shadow-xl backdrop-blur-xl">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg font-bold font-outfit text-white flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-emerald-400" />
                            Scientist Contribution Grid
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                            {totalContributions} contributions in the last 365 days. Keep researching!
                        </p>
                    </div>

                    {/* interactive simulate practice button */}
                    <div className="relative">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSimulatePractice}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)] transition duration-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.6)]"
                        >
                            <Sparkles className="h-3.5 w-3.5" />
                            Perform Lab Practice (+25 XP)
                        </motion.button>
                        
                        <AnimatePresence>
                            {justLogged && (
                                <motion.div
                                    key={animationKey}
                                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                                    animate={{ opacity: 1, y: -25, scale: 1 }}
                                    exit={{ opacity: 0, y: -40 }}
                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                    className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full z-40 flex items-center gap-1 shadow-lg"
                                >
                                    <Sparkles className="h-2.5 w-2.5" />
                                    Logged! +25 XP
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* THE GRID CONTAINER */}
                <div className="w-full overflow-x-auto rounded-2xl border border-white/5 bg-slate-900/40 p-4 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                    <div className="min-w-[690px] relative flex flex-col justify-start">
                        {/* Month labels header */}
                        <div className="relative h-6 text-[10px] text-slate-500 font-mono font-medium select-none">
                            {monthLabels.map((m, idx) => (
                                <span
                                    key={idx}
                                    className="absolute"
                                    style={{ left: `${m.index * 13 + 30}px` }}
                                >
                                    {m.name}
                                </span>
                            ))}
                        </div>

                        {/* Calendar Body (Left Weekdays Labels & Columns of Weeks) */}
                        <div className="flex items-start">
                            {/* Weekday indicator labels */}
                            <div className="flex flex-col justify-between text-[10px] text-slate-500 h-[88px] pr-3 pb-[3px] font-mono font-medium select-none text-right w-[20px]">
                                <span>Sun</span>
                                <span className="text-transparent">Mon</span>
                                <span>Tue</span>
                                <span className="text-transparent">Wed</span>
                                <span>Thu</span>
                                <span className="text-transparent">Fri</span>
                                <span>Sat</span>
                            </div>

                            {/* Contribution blocks */}
                            <div className="flex gap-[3px]">
                                {calendarWeeks.map((week, wIdx) => (
                                    <div key={wIdx} className="flex flex-col gap-[3px]">
                                        {week.map((day, dIdx) => {
                                            if (!day) {
                                                return (
                                                    <div
                                                        key={dIdx}
                                                        className="w-[10px] h-[10px] bg-transparent"
                                                    />
                                                );
                                            }
                                            return (
                                                <div key={dIdx} className="relative group">
                                                    <div
                                                        className={`w-[10px] h-[10px] rounded-[2px] cursor-pointer transition-all duration-300 ${getColorClass(
                                                            day.level
                                                        )}`}
                                                    />
                                                    {/* Pure CSS Tooltip */}
                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block bg-slate-950 border border-white/10 text-white text-[10px] font-mono py-1 px-2.5 rounded-lg whitespace-nowrap z-50 shadow-2xl pointer-events-none">
                                                        <span className="font-bold text-emerald-400">{day.count} contributions</span>
                                                        <span className="text-slate-400"> on {formatDate(day.dateStr)}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* LEGEND & INFO */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 font-medium text-slate-500">
                        <Info className="h-3.5 w-3.5 text-slate-400" />
                        Streaks increase when you gain XP or record lab activity daily.
                    </span>
                    <div className="flex items-center gap-1.5 select-none font-mono text-[10px]">
                        <span>Less</span>
                        <div className="w-[10px] h-[10px] rounded-[2px] bg-slate-800/40 border border-white/5" />
                        <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-500/20 border border-emerald-500/10" />
                        <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-500/40 border border-emerald-500/20" />
                        <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-500/75 border border-emerald-400/30" />
                        <div className="w-[10px] h-[10px] rounded-[2px] bg-emerald-400 border border-emerald-200 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                        <span>More</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
