import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { safeLocalStorage } from '../utils/safeStorage'
import useAuthStore from './useAuthStore'
import { storageService } from '../lib/storageService'

let xpSyncTimer = null;
let pendingXp = 0;

const scheduleXpSync = (amount) => {
    const safeAmount = Number(amount);
    if (!Number.isFinite(safeAmount) || safeAmount <= 0) return;

    pendingXp += safeAmount;
    if (xpSyncTimer) clearTimeout(xpSyncTimer);

    xpSyncTimer = setTimeout(() => {
        const email = useAuthStore.getState().user?.email;
        const flushAmount = pendingXp;
        pendingXp = 0;
        xpSyncTimer = null;
        if (!email || flushAmount <= 0) return;
        storageService.addXP({ email, amount: flushAmount }).catch(() => {
            // no-op, local game state remains source of truth for active session
        });
    }, 700);
};

const getDaysBetween = (dateStr1, dateStr2) => {
    if (!dateStr1 || !dateStr2) return Infinity;
    const d1 = new Date(dateStr1 + 'T00:00:00');
    const d2 = new Date(dateStr2 + 'T00:00:00');
    const diffTime = Math.abs(d2 - d1);
    return Math.round(diffTime / (1000 * 60 * 60 * 24));
};

const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
};

const recordActivityInternal = (state, amount = 1) => {
    const today = getTodayString();
    const lastActive = state.lastActiveDate || '';
    
    let currentStreak = state.currentStreak || 0;
    let longestStreak = state.longestStreak || 0;
    
    if (!lastActive) {
        currentStreak = 1;
        longestStreak = 1;
    } else {
        const days = getDaysBetween(lastActive, today);
        if (days === 1) {
            currentStreak += 1;
        } else if (days > 1) {
            currentStreak = 1;
        }
        // if days === 0 (same day), currentStreak doesn't change
        if (currentStreak > longestStreak) {
            longestStreak = currentStreak;
        }
    }
    
    const activityLog = { ...(state.activityLog || {}) };
    activityLog[today] = (activityLog[today] || 0) + amount;
    
    return {
        activityLog,
        currentStreak,
        longestStreak,
        lastActiveDate: today
    };
};

const useGameStore = create(
    persist(
        (set, get) => ({
            xp: 0,
            level: 1,
            rank: 'Novice Alchemist',
            skillPoints: 0,
            equippedLabCoat: '#ffffff',
            badges: [],
            discoveredReactions: [],
            inventory: [],
            activityLog: {},
            currentStreak: 0,
            longestStreak: 0,
            lastActiveDate: '',

            addXP: (amount, multiplier = 1) => {
                const finalAmount = amount * multiplier;
                set((state) => {
                    const newTotalXP = state.xp + finalAmount;
                    const newLevel = Math.floor(newTotalXP / 500) + 1;

                    // Determine Rank based on Level
                    let newRank = 'Novice Alchemist';
                    if (newLevel >= 5) newRank = 'Adept Mixer';
                    if (newLevel >= 10) newRank = 'Senior Chemist';
                    if (newLevel >= 25) newRank = 'Master Scientist';
                    if (newLevel >= 50) newRank = 'Nobel Laureate';

                    // Check for Level Up
                    const leveledUp = newLevel > state.level;
                    const skillPointsGained = leveledUp ? (newLevel - state.level) * 5 : 0;

                    const activityState = recordActivityInternal(state, 1);

                    // Background sync the streak stats
                    const email = useAuthStore.getState().user?.email;
                    if (email) {
                        storageService.saveStreakAndActivity({
                            email,
                            activityLog: activityState.activityLog,
                            currentStreak: activityState.currentStreak,
                            longestStreak: activityState.longestStreak,
                            lastActiveDate: activityState.lastActiveDate
                        }).catch(() => {});
                    }

                    return {
                        xp: newTotalXP,
                        level: newLevel,
                        rank: newRank,
                        skillPoints: state.skillPoints + skillPointsGained,
                        ...activityState
                    };
                });
                scheduleXpSync(finalAmount);
            },

            recordActivity: (amount = 1) => {
                set((state) => {
                    const activityState = recordActivityInternal(state, amount);
                    
                    const email = useAuthStore.getState().user?.email;
                    if (email) {
                        storageService.saveStreakAndActivity({
                            email,
                            activityLog: activityState.activityLog,
                            currentStreak: activityState.currentStreak,
                            longestStreak: activityState.longestStreak,
                            lastActiveDate: activityState.lastActiveDate
                        }).catch(() => {});
                    }
                    
                    return activityState;
                });
            },

            addSkillPoints: (amount) => set((state) => ({
                skillPoints: state.skillPoints + amount
            })),

            addBadge: (badge) => set((state) => ({
                badges: state.badges.includes(badge) ? state.badges : [...state.badges, badge]
            })),

            discoverReaction: (reactionId) => set((state) => ({
                discoveredReactions: state.discoveredReactions.includes(reactionId)
                    ? state.discoveredReactions
                    : [...state.discoveredReactions, reactionId]
            })),

            setEquippedLabCoat: (colorCode) => set({ equippedLabCoat: colorCode }),

            resetGameStats: () => set({
                xp: 0, level: 1, rank: 'Novice Alchemist',
                badges: [], discoveredReactions: [], inventory: [],
                activityLog: {}, currentStreak: 0, longestStreak: 0, lastActiveDate: ''
            }),

            syncGameStats: (userData) => {
                const xp = userData.xp || 0;
                const level = userData.level || 1;
                
                let rank = 'Novice Alchemist';
                if (level >= 5) rank = 'Adept Mixer';
                if (level >= 10) rank = 'Senior Chemist';
                if (level >= 25) rank = 'Master Scientist';
                if (level >= 50) rank = 'Nobel Laureate';

                set({
                    xp,
                    level,
                    rank,
                    badges: userData.badges || [],
                    activityLog: userData.activityLog || {},
                    currentStreak: userData.currentStreak || 0,
                    longestStreak: userData.longestStreak || 0,
                    lastActiveDate: userData.lastActiveDate || ''
                });
            }
        }),
        {
            name: 'c-lab-game-storage',
            storage: safeLocalStorage
        }
    )
)

export default useGameStore
