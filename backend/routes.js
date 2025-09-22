const express = require("express");
const axios = require("axios");
const router = express.Router();

const COINGECKO_BASE_URL = "https://api.coingecko.com/api/v3";
const API_KEY = process.env.COINGECKO_API_KEY;

let trendingCache = null;
let trendingCacheTime = 0;
const TRENDING_CACHE_DURATION = 60 * 1000;

let coinsCache = {};
const COINS_CACHE_DURATION = 60 * 1000;
async function fetchFromCoinGecko(endpoint, params = {}) {
  try {
    const url = `${COINGECKO_BASE_URL}${endpoint}`;
    const config = { params };
    if (API_KEY) config.headers = { x_cg_pro_api_key: API_KEY };
    const response = await axios.get(url, config);
    return response.data;
  } catch (error) {
    console.error(
      "CoinGecko API error:",
      error.response?.data || error.message
    );
    return null;
  }
}

router.get("/coins/search", async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.json([]);

    const searchData = await fetchFromCoinGecko("/search", { query });
    const coins = (searchData.coins || []).map((c) => ({
      id: c.id,
      name: c.name,
      symbol: c.symbol,
      image: c.large || c.small,
    }));
    res.json(coins);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to search coins" });
  }
});

router.get("/coins", async (req, res) => {
  try {
    const { page = 1, per_page = 50 } = req.query;
    const cacheKey = `${page}-${per_page}`;
    const now = Date.now();

    if (
      coinsCache[cacheKey] &&
      now - coinsCache[cacheKey].time < COINS_CACHE_DURATION
    ) {
      return res.json(coinsCache[cacheKey].data);
    }

    const data = await fetchFromCoinGecko("/coins/markets", {
      vs_currency: "usd",
      order: "market_cap_desc",
      per_page,
      page,
      price_change_percentage: "24h",
    });

    coinsCache[cacheKey] = { data: data || [], time: now };
    res.json(data || []);
  } catch (error) {
    console.error("Error in /coins route:", error.message);
    res.json([]);
  }
});

router.get("/coins/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = await fetchFromCoinGecko(`/coins/${id}`, {
      localization: false,
      tickers: false,
      market_data: true,
      community_data: false,
      developer_data: false,
      sparkline: false,
    });
    res.json(data || {});
  } catch (error) {
    console.error("Error in /coins/:id route:", error.message);
    res.json({});
  }
});

router.get("/trending", async (req, res) => {
  try {
    const now = Date.now();

    if (trendingCache && now - trendingCacheTime < TRENDING_CACHE_DURATION) {
      return res.json(trendingCache);
    }

    const data = await fetchFromCoinGecko("/search/trending");
    const trending = (data?.coins || []).map((c) => c.item || {});

    trendingCache = trending;
    trendingCacheTime = now;

    res.json(trending);
  } catch (error) {
    console.error(
      "Error in /trending route:",
      error.response?.data || error.message
    );

    res.json([
      { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
      { id: "ethereum", name: "Ethereum", symbol: "ETH" },
    ]);
  }
});

module.exports = router;
