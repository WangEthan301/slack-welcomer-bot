import { App } from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});


const options = {
    timeZone: "America/Toronto",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
};

(async () =>    {

    app.event("member_joined_channel", async({event,say}) =>    {
        if(event.channel == process.env.CHANNEL_ID) {
            await say(`welcome to the 6ix <@${event.user}> crofamski`)
        }
    });

    app.message("two twos", async ({message,say}) =>    {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`my poo poos`);
        }
    });

    app.command('/ethanwang', async ({ command, ack, say }) => {
        // Acknowledge command request
        await ack();
        let date = new Date().toLocaleString("en-US", options);
        await say(`Hey I'm Ethan Wang! It is currently ${date} for me`);
    });

    await app.start(process.env.PORT || 3000);
    app.logger.info("Your Slack bot is running!");
})();
