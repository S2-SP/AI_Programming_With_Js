import OpenAI from 'openai';
import readline from 'readline';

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

//------------using openai chat completions API, using stream------------------

// const openai = new OpenAI();

// async function hello(developerType){
//     const stream = await openai.chat.completions.create({
//         messages: [
//             {
//                 role:'system', 
//                 content: 'You are a technical interviewer. You will ask questions to a developer based on their type.'
//             },
//             {
//                 role:'user', 
//                 content: `Give me 3 interview questions for ${developerType} Developer.`}
//         ],
//             model: "gpt-3.5-turbo",
//             stream: true,
//             max_tokens:64, // gives a short response
//     });
//     //write the response 
//     //loop through the stream
//     //when it gets a chunk, write it to the console
//     //when its done, close the stream
//     for await (const chunk of stream){
//         process.stdout.write(chunk.choices[0].delta.content || '');
//     }
// }
// hello("JavaScript");


// // function countCats(pet){
// //     const byCategory = (category) => (pet) => pet.category === category;
// //     return pets.filer(byCategory('cat')).length;
// // }

/*async function test(){
    const completion = await openai.chat.completions.create({
        messages:[{
            role:'system',
            content:'You are a technical interviewer.'
        },{
            role:'user',
            content: 'Provide me technical questions for a JavaScript developer.'
        }],
        model: 'gpt-3.5-turbo',
        temperature: 0.7,
        max_tokens: 64,
        stream: true

        
    });

    for await(const chunk of completion){
        process.stdout.write(chunk.choices[0].delta.content || '');
    }

}

test();
*/