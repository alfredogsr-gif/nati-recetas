
'use client';

const ROULETTE_STATS_KEY = 'rouletteStats_v1';

export interface RouletteStats {
    spins: number;
    prizes: number;
    visits: number;
    timestamp: number;
}

export const getRouletteStats = (): RouletteStats => {
    if (typeof window === 'undefined') {
        return { spins: 0, prizes: 0, visits: 0, timestamp: Date.now() };
    }

    let storedStats: Partial<RouletteStats> = {};
    try {
        const item = localStorage.getItem(ROULETTE_STATS_KEY);
        if (item) {
            storedStats = JSON.parse(item);
        }
    } catch (e) {
        console.error("Failed to parse roulette stats, resetting.", e);
        storedStats = {};
    }

    const now = Date.now();
    let {
        spins = 1400 + Math.floor(Math.random() * 200),
        prizes = 150 + Math.floor(Math.random() * 50),
        visits = 8000 + Math.floor(Math.random() * 1000),
        timestamp = now
    } = storedStats;
    
    // Simulate stat increases since last visit
    const hoursPassed = (now - timestamp) / (1000 * 60 * 60);
    if (hoursPassed > 0.1) { // Only update if it's been a little while
        spins += Math.floor(Math.random() * 5 * Math.max(1, hoursPassed));
        prizes += Math.floor(Math.random() * 1 * Math.max(1, hoursPassed));
        visits += Math.floor(Math.random() * 10 * Math.max(1, hoursPassed));
    }

    const newStats: RouletteStats = { spins, prizes, visits, timestamp: now };
    
    // Save the potentially updated stats
    try {
        localStorage.setItem(ROULETTE_STATS_KEY, JSON.stringify(newStats));
    } catch (e) {
        console.error("Failed to save roulette stats.", e);
    }
    
    return newStats;
};

export const updateRouletteStats = (hasWonPrize: boolean): RouletteStats => {
     if (typeof window === 'undefined') {
        return { spins: 0, prizes: 0, visits: 0, timestamp: Date.now() };
    }
    
    const currentStats = getRouletteStats();

    const newStats: RouletteStats = {
        spins: currentStats.spins + 1,
        prizes: hasWonPrize ? currentStats.prizes + 1 : currentStats.prizes,
        visits: currentStats.visits, // Visits are counted on page load
        timestamp: Date.now()
    };

    try {
        localStorage.setItem(ROULETTE_STATS_KEY, JSON.stringify(newStats));
    } catch (e) {
        console.error("Failed to save updated roulette stats.", e);
    }

    return newStats;
};
