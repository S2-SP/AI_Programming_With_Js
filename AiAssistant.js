/*

import OpenAI from "openai";
import "dotenv/config";
import readline from "readline";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(
  "Share your opening paragraph with the speaker coach!  \n",
  async (question) => {
    const run = await openai.beta.threads.createAndRun({
      assistant_id: "asst_mdJSLhqa8E1Lc1djhq1Ccz8w",
      thread: {
        messages: [
          {
            role: "user",
            content: question
          }
        ]
      }
    });
    async function checkStatus() {
      let status = await openai.beta.threads.runs.retrieve(
        run.thread_id,
        run.id
      );
      if (status.status === "completed") {
        let messages =
          await openai.beta.threads.messages.list(
            run.thread_id
          );
        messages.data.forEach((msg) => {
          const content = msg.content[0].text.value;
          console.log(content);
        });
      } else {
        console.log("Run is not completed yet.");
      }
    }
    setTimeout(() => {
      checkStatus(run.thread_id, run.id);
    }, 20000);
  }
);

// async function betterSpeaker(){
//     const assistant = await openai.beta.assistants.create({
//         name: "Richy The Coach",
//         instructions:"You are a speaker coach. take the content of my speech and make it better and funnier.",
//         model:"gpt-4"
//     });
//     console.log(assistant);
// }
// betterSpeaker();

*/