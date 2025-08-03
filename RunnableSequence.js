/*

import { ChatOpenAI} from "@langchain/openai";
//import {ChatPromptTemplate} from "@langchain/core/prompts";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import {StringOutputParser} from "@langchain/core/output_parsers";
import "dotenv/config";

/*
install dependencies:
npm install @langchain/openai @langchain/core dotenv
npm install @langchain/community


//this is using ChatPromptTemplate
// const prompt = ChatPromptTemplate.fromMessages([
//     "human", "Write a haiku about {topic}",
// ]);


//using PromptTemplate
const prompt = PromptTemplate.fromTemplate(
    "Write a haiku about {topic}"
);

const chatModel = new ChatOpenAI();

const parser = new StringOutputParser();

//list of functiosn that we can put together
//using ChatPromptTemplate
//const chain = prompt.pipe(chatModel).pipe(parser);


//using RunnableSequence
//helps make different sequesnces of operations
const chain = RunnableSequence.from([prompt, chatModel, parser]);

const response = await chain.invoke({
    topic: "spaceships"
});

//const population = await chatModel.invoke("What is the population of Kathmandu, Nepal?");

console.log(response);

*/