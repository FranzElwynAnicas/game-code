const express = require('express');
const path = require('path');
const CodeFetcher = require('./code-fetcher.js');
const { GAMES_CONFIG } = require('./games-config.js');

const app = express();
const PORT = process.env.PORT || 3000;
const codeFetcher = new CodeFetcher();

// API endpoint for specific game
app.get('/api/codes/:game', async (req, res) => {
    const gameId = req.params.game;
    const result = await codeFetcher.fetchGameCodes(gameId);
    res.json(result);
});

// API endpoint for all games
app.get('/api/all-codes', async (req, res) => {
    const results = await codeFetcher.fetchAllGames();
    res.json(results);
});

// API endpoint for multiple selected games
app.get('/api/codes', async (req, res) => {
    const games = req.query.games ? req.query.games.split(',') : Object.keys(GAMES_CONFIG);
    const results = await codeFetcher.fetchSpecificGames(games);
    res.json(results);
});

// Get list of available games
app.get('/api/games', (req, res) => {
    const games = Object.entries(GAMES_CONFIG)
        .filter(([_, config]) => config.enabled)
        .map(([id, config]) => ({
            id: id,
            name: config.name,
            icon: config.icon,
            color: config.color
        }));
    res.json(games);
});

// Serve main website
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`GameCodes running on port ${PORT}`);
    console.log(`Enabled games: ${Object.keys(GAMES_CONFIG).filter(id => GAMES_CONFIG[id].enabled).join(', ')}`);
});