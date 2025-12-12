# Discord Bot Utility - List Joined Servers

This is a simple script that lists the servers that your discord bot is in. Just put your bot's token inside a [.env](.env.example) file with an optional `LOG_CHANNEL` snowflake and you're done!

## Steps - How to use?

Make sure you already have [NodeJS](https://nodejs.org/) and [bun](https://bun.sh/) installed.

1. Clone this repository
2. Run `bun install`
3. Make a `.env` file in the root directory, use [.env.example](.env.example) as reference
   - Leaving the `LOG_CHANNEL` variable empty makes the script log the joined servers in console
4. Run `bun run start`
5. Done!