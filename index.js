const { Client, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildVoiceStates,
  ],
  partials: [Partials.Channel]
});

client.once("ready", () => {
  console.log(`NovaShop est connecté en tant que ${client.user.tag}`);
});

client.login(process.env.MTQ2MDk2MTcwOTMzMzQxODA0OA.G0nDzr.37YhricyAs0G2GwwRyKnv70lDAhSsFML1JJ1_E);
