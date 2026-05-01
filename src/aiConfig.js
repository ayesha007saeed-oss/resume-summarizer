import { HfInference } from "@huggingface/inference";

// Naya variable naam jo hum ne .env mein rakha hai
const HF_TOKEN = process.env.REACT_APP_AI_SERVICE_TOKEN;

if (!HF_TOKEN) {
    console.error("HF_TOKEN is missing! Check your .env file.");
}

const hf = new HfInference(HF_TOKEN);

export const getAISuggestion = async (fullPrompt) => {
  try {
    const response = await hf.chatCompletion({
      model: "meta-llama/Meta-Llama-3-8B-Instruct", 
      messages: [{ role: "user", content: fullPrompt }],
      max_tokens: 500,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("AI Error:", error);
    return "AI is busy. Please try clicking 'Generate' again.";
  }
};