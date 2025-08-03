/* Multiple Prompts with RunnableSequence

import { ChatOpenAI} from "@langchain/openai";
//import {ChatPromptTemplate} from "@langchain/core/prompts";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import {StringOutputParser} from "@langchain/core/output_parsers";
import "dotenv/config";

//using PromptTemplate
const prompt1 = PromptTemplate.fromTemplate(
    "What town is {restaurant} restaurant in? Response with the name of one town."
);

const prompt2 = PromptTemplate.fromTemplate(
    "What country is the restaurant ${restaurant} in? Respond in ${language}."
)
const chatModel = new ChatOpenAI();

const parser = new StringOutputParser();

const chain1 = prompt1.pipe(chatModel).pipe(parser);
const chain2 = RunnableSequence.from([{
    restaurant: chain1,
    language:(input) => input.language
},
prompt2, chatModel, parser]);

const response = await chain2.invoke({
    restaurant: "Le Pigeon",
    language: "French"
});

//const population = await chatModel.invoke("What is the population of Kathmandu, Nepal?");

console.log(response);

*/