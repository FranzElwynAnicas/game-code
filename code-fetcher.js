const { GAMES_CONFIG } = require('./games-config.js');

class CodeFetcher {
    constructor() {
        this.cache = new Map();
        this.lastFetch = new Map();
    }

    async fetchGameCodes(gameId) {
        const game = GAMES_CONFIG[gameId];
        if (!game || !game.enabled) {
            throw new Error(`Game ${gameId} is not enabled or doesn't exist`);
        }

        try {
            const response = await fetch(game.apiUrl);
            const data = await response.json();
            
            // Apply custom data mapper if exists, otherwise use standard format
            let processedData = data;
            if (game.dataMapper) {
                processedData = game.dataMapper(data);
            }
            
            // Standardize the output
            const codes = processedData.codes || [];
            const activeCodes = codes.filter(code => code.status === 'OK' || code.status === 'active');
            
            return {
                success: true,
                game: gameId,
                gameName: game.name,
                icon: game.icon,
                codes: activeCodes,
                lastUpdated: new Date().toISOString(),
                totalCount: activeCodes.length
            };
        } catch (error) {
            console.error(`Error fetching ${game.name} codes:`, error);
            return {
                success: false,
                game: gameId,
                gameName: game.name,
                error: error.message,
                codes: []
            };
        }
    }

    async fetchAllGames() {
        const enabledGames = Object.keys(GAMES_CONFIG).filter(
            gameId => GAMES_CONFIG[gameId].enabled
        );
        
        const results = {};
        for (const gameId of enabledGames) {
            results[gameId] = await this.fetchGameCodes(gameId);
        }
        return results;
    }

    async fetchSpecificGames(gameIds) {
        const results = {};
        for (const gameId of gameIds) {
            if (GAMES_CONFIG[gameId] && GAMES_CONFIG[gameId].enabled) {
                results[gameId] = await this.fetchGameCodes(gameId);
            }
        }
        return results;
    }
}

module.exports = CodeFetcher;