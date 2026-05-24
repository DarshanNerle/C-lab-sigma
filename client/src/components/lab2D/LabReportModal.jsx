import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, Clock, Beaker, Sparkles, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * LabReportModal — Instant session-end summary popup.
 * Uses createPortal to render into the fullscreen element (when active)
 * or document.body, so it always remains visible regardless of fullscreen state.
 */
export default function LabReportModal({ isOpen, onClose, summaryData }) {
    const navigate = useNavigate();

    if (typeof document === 'undefined') return null;
    if (!summaryData) return null;

    const { labName, xpGained, rating, durationSeconds, chemicalsCount } = summaryData;
    const minutes = Math.floor((durationSeconds || 0) / 60);
    const seconds = (durationSeconds || 0) % 60;

    const handleProfileRedirect = () => {
        onClose();
        navigate('/profile');
    };

    // Portal target: prefer fullscreen element so modal is visible in fullscreen mode
    const portalTarget = document.fullscreenElement || document.body;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 flex items-center justify-center p-4" style={{ zIndex: 200000 }}>
                    {/* Dark glassmorphic backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
                    />

                    {/* Modal body */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, y: 40 }}
                        transition={{ type: 'spring', damping: 22, stiffness: 260 }}
                        className="relative w-full max-w-lg bg-slate-900 border border-white/10 rounded-[32px] overflow-hidden shadow-[0_0_80px_rgba(16,185,129,0.25)] text-white"
                        style={{ zIndex: 200001 }}
                    >
                        {/* Upper colorful status strip */}
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500" />

                        {/* Ambient background glow */}
                        <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-br from-emerald-600/10 via-teal-500/5 to-transparent pointer-events-none" />

                        <div className="p-8 relative">
                            {/* Success Icon Header */}
                            <div className="flex flex-col items-center text-center mt-2 mb-6">
                                <motion.div
                                    initial={{ scale: 0, rotate: -45 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: 'spring', delay: 0.15, damping: 12 }}
                                    className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.2)] mb-4"
                                >
                                    <CheckCircle2 className="h-10 w-10 animate-pulse" />
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                                        className="absolute -inset-1 border border-dashed border-emerald-400/20 rounded-full"
                                    />
                                </motion.div>
                                <h2 className="text-2xl font-black font-outfit uppercase tracking-wider text-white">Lab Session Complete!</h2>
                                <p className="text-xs text-slate-400 mt-1 max-w-[80%]">
                                    Laboratory logs for <span className="text-emerald-400 font-bold">{labName}</span> have been synchronized.
                                </p>
                            </div>

                            {/* Performance metrics grid */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                {/* XP Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex items-center gap-3"
                                >
                                    <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                                        <Sparkles className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider text-left">XP Earned</span>
                                        <span className="font-mono text-lg font-black text-emerald-400 block text-left">+{xpGained} XP</span>
                                    </div>
                                </motion.div>

                                {/* Rating Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex items-center gap-3"
                                >
                                    <div className="h-10 w-10 rounded-xl bg-yellow-500/10 text-yellow-400 flex items-center justify-center shrink-0">
                                        <Award className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider text-left">Rating</span>
                                        <span className="font-mono text-lg font-black text-yellow-400 block text-left">
                                            {rating || 5} / 5 <span className="text-[10px] text-slate-400 font-medium">★</span>
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Duration Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex items-center gap-3"
                                >
                                    <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                                        <Clock className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider text-left">Time Spent</span>
                                        <span className="font-mono text-sm font-black text-white block text-left">
                                            {minutes > 0 ? `${minutes}m ` : ''}{seconds}s
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Chemicals Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex items-center gap-3"
                                >
                                    <div className="h-10 w-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
                                        <Beaker className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider text-left">Matter Log</span>
                                        <span className="font-mono text-sm font-black text-cyan-400 block text-left">
                                            {chemicalsCount || 1} Chemicals
                                        </span>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Sync verification banner */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.55 }}
                                className="bg-emerald-950/20 border border-emerald-900/30 rounded-2xl p-4 flex items-start gap-3 mb-6 text-xs text-slate-300"
                            >
                                <UserCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                                <p className="leading-normal text-left">
                                    <strong>Cloud Sync Successful:</strong> Your practice score and consecutive streak progress have been recorded in the C-Lab Master database ledger.
                                </p>
                            </motion.div>

                            {/* Action buttons */}
                            <div className="flex gap-3">
                                <button
                                    onClick={onClose}
                                    className="flex-1 py-3.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 border border-white/5 rounded-2xl text-xs font-bold uppercase tracking-widest text-slate-300 transition duration-200"
                                >
                                    Close Report
                                </button>
                                <button
                                    onClick={handleProfileRedirect}
                                    className="flex-1 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-slate-950 font-black uppercase text-xs tracking-widest rounded-2xl shadow-lg shadow-emerald-900/30 transition duration-200"
                                >
                                    View Streak
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        portalTarget
    );
}
