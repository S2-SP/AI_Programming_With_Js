/*
// JavaScript code​​​​​​‌‌​‌‌‌‌​‌​​​​​​‌​​‌‌​​​‌​ below
// Write your answer here, and then test your code.
// Your job is to implement the createCompletionRequest() method.

// Change these Boolean values to control whether you see 
// the expected answer and/or hints.
const showExpectedResult = false;
const showHints = false;

function getUserPrompt(question) {
    return new Promise((resolve) => {
      // In a real app, this would use readline or another input method
      // Here we're simulating a response

      setTimeout(() => {
        resolve({ input: `Response to: ${question}` });
      }, 500);
    });
}

function createImageDescription(imageUrl){
  return{
    model:"gpt-4-vision-preview",
    messages:[{
      role:'system',
      content:'You are a helpful assistant who can describe images'
    },
    {
      role:'user',
      content:[
        {type:"text", text:"Please describe this image in detai"},
        {type:"image_url", image_url: {
          url: imageUrl
        }}
      ]
    }
  
  ],
  model: 'gpt-4-vision-preview',
  max_tokens: 300
  }
}

function prepareAudioTranscription(audioPath){
  return{
    model: "whisper-1",
    file: audioPath,
    response_format: "json"
  }
}


----test Data-----

// You can test each function here
async function testFunctions() {
    try {
      // Test getUserPrompt
      const question = "What's your favorite color?";
      const userInput = await getUserPrompt(question);
      console.log("User input result:", userInput);
      
      // Test createImageDescription
      const imageUrl = "https://example.com/image.jpg";
      const imageConfig = createImageDescription(imageUrl);
      console.log("Image analysis config:", JSON.stringify(imageConfig, null, 2));
      
      // Test prepareAudioTranscription
      const audioPath = "recording.mp3";
      const transcriptionConfig = prepareAudioTranscription(audioPath);
      console.log("Audio transcription config:", transcriptionConfig);
    } catch (error) {
      console.error("Error testing functions:", error);
    }
  }
  
  testFunctions();

  */