import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';    
dotenv.config()

async function ON(){
  const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: "gemini-helium",
  input: "what is earth",
  stream:true
});

  for await ( const data of interaction){
  console.log(data)

}

}
ON()

// console.log(interaction.output_text);
// console.log(interaction.output_image)
