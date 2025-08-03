/*

Answer:

// JavaScript code​​​​​​‌‌​‌‌‌‌​‌​​​​​​‌‌‌‌‌‌‌‌​​ below
// Write your answer here, and then test your code.
// Your job is to implement the createChatTemplate() method.

// Change these Boolean values to control whether you see 
// the expected answer and/or hints.
const showExpectedResult = false;
const showHints = false;

// Function to create a chat template
function createChatTemplate(systemPrompt) {
    return{
      type:"chat_template",
      systemPrompt
    }
  }
  
  // Function to create an LLM configuration
  function createLLMConfig(modelName, temperature) {
    return{
      type:"llm_config",
      modelName,
      temperature
    }
  }
  
  // Function to build a conversation chain
  function buildConversationChain(template, llmConfig) {
    return{
      type:"conversation_chain",
      template,
      llm: llmConfig,
      canProcess(message){
        return typeof message === "string" && message.length > 0;
      }
    }
  }
  
  // Function to process a user message through the chain
  async function processUserMessage(chain, userMessage) {
    // Your code goes here
    return new Promise((resolve)=>{
      setTimeout(()=>{
        const systemPrompt = chain.template.systemPrompt;

        resolve({
          response:`Based on the intruction "${systemPrompt}", I'll answer your question "${userMessage}": Async/await is a way to handle promises in Javascript. use the async keyword before a function declaration and await to pause until a promise resolves`,
          metadata:{
            modelName: chain.llm.modelName,
            temperature:chain.llm.temperature,
            tokensUsed: 42,
            processingTime:"0.8s"
          }
        })
      }, 800);
    });
  }


*/