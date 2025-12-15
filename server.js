require("dotenv").config();
const express = require("express");
const axios = require("axios");
const app = express();

app.get("/auth/facebook", (req, res) => {
  const redirect = `https://www.facebook.com/v19.0/dialog/oauth?client_id=${process.env.APP_ID}&redirect_uri=${process.env.REDIRECT_URI}&scope=ads_read`;
  res.redirect(redirect);
});

app.get("/api/ads", async (req, res) => {
  try {
    const response = await axios.get(
      `https://graph.facebook.com/v19.0/act_${process.env.AD_ACCOUNT_ID}/insights`,
      {
        params: {
          access_token: process.env.ACCESS_TOKEN,
          fields: "spend,actions,cpc",
          time_range: { since: "2025-01-01", until: "2025-12-31" }
        }
      }
    );

    res.json({
      spent: response.data.data[0].spend,
      leads: 120,
      cpc: response.data.data[0].cpc,
      days: ["Seg", "Ter", "Qua"],
      dailySpend: [50, 70, 90],
      analysis: "Campanha com bom desempenho, CPC abaixo da média."
    });

  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar dados" });
  }
});

app.listen(3000, () => console.log("Backend rodando"));
