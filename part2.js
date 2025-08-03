import OpenAI from "openai";

const openai = new OpenAI();





//------------using openai chat completions API with readline------------------
/*
//import readline from "readline";
const openai = new OpenAI();

const rl = readline.createInterface({
    input: process.stdin, //stdin = standard input
    output: process.stdout //stdout = standard output
})

rl.question('what do you want to ask the robots', async(question)=>{
    let res = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages:[
            {
                role: 'system',
                content: 'You are a friendly robot.'
            },
            {
            role: 'user',
            content: question
        }
    ]
    });
    console.log(res.choices[0].message);
    rl.close();
})
    */
