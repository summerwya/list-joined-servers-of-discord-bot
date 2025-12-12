import { Client, EmbedBuilder, Events, GatewayIntentBits, Guild } from "discord.js";
import "dotenv/config";

// Make our client
const client = new Client({
    intents: [GatewayIntentBits.Guilds],
});

// Wait for the client to be ready and logged in
client.once(Events.ClientReady, async client => {
    console.log(`Logged in as ${client.user.tag}`);

    // Add each guild to the list
    let guildList: Guild[] = [...client.guilds.cache.values()];

    // Return and kill the client if bot isn't inside any server
    if (guildList.length === 0) {
        console.log("This bot is not in any servers");

        // Kill the client
        return await client.destroy();
    }

    console.log(`This bot is in ${guildList.length} guild${guildList.length > 1 ? 's' : ''}`);

    // Check if LOG_CHANNEL was provided and handle appropriately
    if (!process.env.LOG_CHANNEL) await logInConsole(guildList);
    else await logInChannel(guildList)

    // Kill the client
    await client.destroy();
});

// SECTION - Ways of showing the output
async function logInChannel(guildList: Guild[]) {
    const channel = await client.channels.fetch(process.env.LOG_CHANNEL!);

    // Return if bot doesn't have permission to send in that channel
    if (!channel?.isSendable()) {
        console.error("LOG_CHANNEL was provided but the bot doesn't have permission to send message in there, logging in the console instead...");
        return await logInConsole(guildList);
    }

    // Loop through every guild the bot's in, then send in chunks of 10 (max embeds)
    for(let i = 0; i < guildList.length; i += 10) {
        const embeds: EmbedBuilder[] = [];
        const chunkedGuilds = guildList.slice(i, i + 10); // Chunk out guilds because discord only allows 10 embeds per message

        // Create an embed for every guild
        for(let guild of chunkedGuilds) {
            console.log(`Processing ${guild.name}...`);
            const serverOwner = await guild.fetchOwner();
            
            const embed = new EmbedBuilder();
            embed.setAuthor({
                name: serverOwner.user.username,
                iconURL: serverOwner.user.displayAvatarURL()
            });
            embed.setTitle(guild.name || '<no name>');
            embed.setDescription(guild.description || '<no desc>');
            embed.setImage(guild.iconURL());
            embed.setTimestamp(guild.createdTimestamp);
            embed.addFields(
                { name: "Member Count", value: "" + guild.memberCount },
                { name: "Joined Date", value: guild.joinedAt.toString()}
            );

            embeds.push(embed);
        }
        await channel.send({ content: `# Guilds that this bot's in (${i+1}-${i + chunkedGuilds.length} of ${guildList.length} total)`, embeds });
    }
}

async function logInConsole(guildList: Guild[]) {
    for(let i = 0; i < guildList.length; i++) {
        const guild = guildList[i];
        const owner = await guild.fetchOwner();

        console.log(`
${i+1}. "${guild.name}"
   Description\t:\t${guild.description}
   Member Count\t:\t${guild.memberCount}
   Joined at\t:\t${guild.joinedAt}
   Created At\t:\t${guild.createdAt}
   Creator\t\t:\t${owner.user.username} (${owner.user.id})`);
    }
}
// !SECTION

// Start the client login process
if (process.env.DISCORD_TOKEN) client.login(process.env.DISCORD_TOKEN);
else console.error("You didn't provide a discord bot token!");