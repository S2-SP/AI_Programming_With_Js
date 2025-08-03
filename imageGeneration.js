/* 
-----This code generates an image using OpenAI's DALL-E 3 model based on a detailed prompt.-----

import "dotenv/config";
import axios from "axios";

axios.post("https://api.openai.com/v1/images/generations", {
    model:"dall-e-3",
    prompt: "Envision a cityscape set in the distant future, where the tantalizing glow of the sunset mysteriously contrasts the luminous display of neon lights. In this ultramodern world, vehicles defy gravity, traversing the air currents between towering skyscrapers. The skyline is composed of staggeringly tall buildings, each sparkling with innumerable windows reflecting the setting sun's pastel hues. These architectural marvels pledge to innovation, flaunting protruding platforms, suspended gardens, and energy-efficient luminescent panels. Amid the sophisticated city, flying cars soar across the horizon making it a cyberpunk utopia. A harmony of pastel sunset palette and neon light show that redefines urban aesthetics.",
    size:"1024x1024"
},{
    headers:{
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": `application/json`
    }
}).then((response)=>{
    console.log("Response:", response.data);
});

/* prompt


Response: {
  text: 'Have you ever seen magic like this in real life, in real time?',
  usage: { type: 'duration', seconds: 7 }
}
sefrinapradhan@Sefrinas-MacBook-Pro Chapter1 % node index
Response: {
  created: 1754191780,
  data: [
    {
      revised_prompt: "Envision a cityscape set in the distant future, where the tantalizing glow of the sunset mysteriously contrasts the luminous display of neon lights. In this ultramodern world, vehicles defy gravity, traversing the air currents between towering skyscrapers. The skyline is composed of staggeringly tall buildings, each sparkling with innumerable windows reflecting the setting sun's pastel hues. These architectural marvels pledge to innovation, flaunting protruding platforms, suspended gardens, and energy-efficient luminescent panels. Amid the sophisticated city, flying cars soar across the horizon making it a cyberpunk utopia. A harmony of pastel sunset palette and neon light show that redefines urban aesthetics.",
      url: 'https://oaidalleapiprodscus.blob.core.windows.net/private/org-0o81OG5ZwCEiT3eQZZfnuZbM/user-ztVUAih6aJMjdFw76gSg4gtY/img-QPdkJyHcyhZoOmHDxiFtZWaz.png?st=2025-08-03T02%3A29%3A40Z&se=2025-08-03T04%3A29%3A40Z&sp=r&sv=2024-08-04&sr=b&rscd=inline&rsct=image/png&skoid=8b33a531-2df9-46a3-bc02-d4b1430a422c&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-08-02T07%3A46%3A36Z&ske=2025-08-03T07%3A46%3A36Z&sks=b&skv=2024-08-04&sig=BvmAUtLAVu5RT8Has5744X5voCoT8zC4u4iDLatV8dQ%3D'
    }
  ]
}

------ with revised prompt ------
url: https://oaidalleapiprodscus.blob.core.windows.net/private/org-0o81OG5ZwCEiT3eQZZfnuZbM/user-ztVUAih6aJMjdFw76gSg4gtY/img-QrmBp3L9sfGRnmnjHgvtrQKj.png?st=2025-08-03T02%3A30%3A58Z&se=2025-08-03T04%3A30%3A58Z&sp=r&sv=2024-08-04&sr=b&rscd=inline&rsct=image/png&skoid=8b33a531-2df9-46a3-bc02-d4b1430a422c&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-08-02T14%3A07%3A33Z&ske=2025-08-03T14%3A07%3A33Z&sks=b&skv=2024-08-04&sig=XuUeyNnViXNEE9clyajO%2B2EClbLFCUP7zuSdv0Tpmeo%3D
  */
