// Game configurations - easily add new games here!
const GAMES_CONFIG = {
    genshin: {
        name: "Genshin Impact",
        apiUrl: "https://hoyo-codes.seria.moe/codes?game=genshin",
        icon: "🎮",
        color: "#667eea",
        enabled: true,
        rewardFormatter: (rewards) => {
            // Special formatting for Genshin rewards
            if (!rewards) return "Not specified";
            return rewards.replace(/;/g, '<br>').replace(/\*/g, ' × ');
        }
    },

    /*
    honkai: {
        name: "Honkai Impact 3rd",
        apiUrl: "",
        icon: "⚡",
        color: "#e94560",
        enabled: true,
        rewardFormatter: (rewards) => {
            return rewards || "Not specified";
        }
    },
    */


    honkai_star_rail: {
        name: "Honkai: Star Rail",
        apiUrl: "https://hoyo-codes.seria.moe/codes?game=hkrpg", 
        icon: "🚂",
        color: "#4ecdc4",
        enabled: true,
        rewardFormatter: (rewards) => {
            return rewards || "Not specified";
        }
    },

    zenless: {
        name: "Zenless Zone Zero",
        apiUrl: "https://hoyo-codes.seria.moe/codes?game=nap",
        icon: "⚡",
        color: "#ff6b6b",
        enabled: true,
        rewardFormatter: (rewards) => {
            return rewards || "Not specified";
        }
    },

    /*
    // Add custom games with different APIs
    custom_game: {
        name: "Custom Game",
        apiUrl: 
        icon: "🎯",
        color: "#95e77e",
        enabled: false,
        // Custom data mapper if API structure is different
        dataMapper: (data) => {
            // Map external API to our standard format
            return {
                codes: data.items || data.codes || [],
                game: "custom_game"
            };
        },
        rewardFormatter: (rewards) => {
            return rewards || "Not specified";
        }
    }
    */
};

module.exports = { GAMES_CONFIG };
