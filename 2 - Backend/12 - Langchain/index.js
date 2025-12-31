import { config } from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";

config();

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  apiKey: process.env.GEMINI_API_KEY
});

const promptTemplate = PromptTemplate.fromTemplate(`Explain {topic} in very simple way like ELI5. Make sure to include the core concepts and avoid unnecessary jargon and make the answer as concise as possible`);

promptTemplate.invoke({topic: 'express'}).then((response) => {
  console.log(response.value);
})

promptTemplate.pipe(model).invoke({
  topic: 'express'
}).then(response => {
  console.log(response.content);
});

const chain = promptTemplate.pipe(model);

chain.invoke({topic: 'NodeJS'}).then((response) => {
  console.log(response.content);
})