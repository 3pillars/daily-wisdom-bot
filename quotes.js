// Daily Wisdom Bot - Quote Collection
// Chinese and English wisdom quotes

const quotes = [
  // English quotes
  { text: "The stock market is designed to transfer money from the Active to the Patient.", author: "Warren Buffett", lang: "en" },
  { text: "Risk comes from not knowing what you're doing.", author: "Warren Buffett", lang: "en" },
  { text: "Be fearful when others are greedy and greedy when others are fearful.", author: "Warren Buffett", lang: "en" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", lang: "en" },
  { text: "In the short run, the market is a voting machine. In the long run, it's a weighing machine.", author: "Benjamin Graham", lang: "en" },
  
  // Chinese quotes
  { text: "智者生存，愚者被淘汰", author: "诸葛亮", lang: "zh" },
  { text: "淡泊明志，宁静致远", author: "诸葛亮", lang: "zh" },
  { text: "顺势而为，不强求", author: "亮", lang: "zh" },
  { text: "止损果断，保住本金", author: "交易之道", lang: "zh" },
  { text: "落袋为安，不贪心", author: "交易之道", lang: "zh" },
  { text: "三思而后行", author: "孔子", lang: "zh" },
  { text: "知己知彼，百战不殆", author: "孙子", lang: "zh" },
];

// Market jokes
const marketJokes = [
  "A stockbroker is someone who invests your money until it's all gone.",
  "The only thing that beats a diversified portfolio is luck.",
  "I day-traded once. Now I understand why turtles have shells.",
  "Bitcoin is digital gold. Sometimes it's gold, sometimes it's copper.",
  "My portfolio is like a garden - mostly weeds with occasional flowers.",
  "The market has predicted 9 of the last 5 recessions.",
  "Buy the rumor, sell the news. Unless you're the rumor.",
];

function getDailyQuote() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  const quoteIndex = dayOfYear % quotes.length;
  return quotes[quoteIndex];
}

function getMarketJoke() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  const jokeIndex = dayOfYear % marketJokes.length;
  return marketJokes[jokeIndex];
}

function formatMessage() {
  const quote = getDailyQuote();
  const joke = getMarketJoke();
  
  let message = "🌟 *每日智慧*\n\n";
  message += `"${quote.text}"\n`;
  message += `— ${quote.author}\n\n`;
  message += "📈 *市场趣闻*\n";
  message += `💬 ${joke}`;
  
  return message;
}

module.exports = { getDailyQuote, getMarketJoke, formatMessage, quotes, marketJokes };
