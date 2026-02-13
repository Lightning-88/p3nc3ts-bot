import { bot } from "./config/bot";
import "./services/client";

bot.launch(() => {
  console.log("Bot started");
});
