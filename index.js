import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";
dotenv.config();
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log("==================")
console.log("my chatbot")
console.log("======================")
console.log("type exit to stop.\n")

async function chat() {
    while(true) {
        const userInput = await rl.question("Enter Email: ");
        if(userInput.toLowerCase() === "exit") {
            console.log("Exiting...");
            rl.close();
            break;
        }
    
    const interaction = await ai.interactions.create({
  model: "gemini-3.1-flash-lite",
    input: "",

});
console.log( "Bot:",interaction.output_text);
}

}
chat();

