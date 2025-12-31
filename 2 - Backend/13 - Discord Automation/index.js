require("dotenv").config();
const { Client, GatewayIntentBits, AttachmentBuilder } = require("discord.js");
const { GoogleGenAI } = require("@google/genai");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

async function generateImage(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: prompt
  });
  
  for(const part of response.candidates[0].content.parts){
    if(part.text){
      console.log(part.text);
    } else if(part.inlineData){
      const imageData = part.inlineData.data;
      const buffer = Buffer.from(imageData, 'base64');
      // fs.writeFileSync('gemini-native-image.png', buffer);
      // console.log("Image saved as gemini-native-image.png");
      return buffer;
    }
  }
}

client.once("clientReady", () => {
  console.log("Ready!");
});

client.on("messageCreate",async (message) => {
  const isBot = message.author.bot;
  const attachments = message.attachments;

  if (isBot) return;

  // if (message.content.toLowerCase() === "hello") {
  //   message.reply("Hello! Good evening..");
  // }

  // console.log(attachments);
  // attachments.forEach((attachment) => {
  //   console.log(attachment.url);
  // });

  const imageBuffer = await generateImage(message.content);

  if(imageBuffer){
    const attachment = new AttachmentBuilder(imageBuffer, {name: 'GeneratedImage.png'});
    message.channel.send({
      attachments: [attachment]
    })
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
