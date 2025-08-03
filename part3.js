
//------------getting the image description using model gpt-4o------------------
/*
const openai = new OpenAI();

async function ImageDescription(){
    let response = await openai.chat.completions.create({
        messages:[{
            role:"user",
            content:[{
                type: "text",
                text:"What is this picture of?"
            },{
                type: "image_url",
                image_url: {
                   url: "https://www.moonhighway.com/articles/incorporating-rest-data/images/skiing.jpeg"
                }
            }]
        }],
        model:'gpt-4o',
    }
);
    console.log(response.choices[0].message);
}

ImageDescription();
*/