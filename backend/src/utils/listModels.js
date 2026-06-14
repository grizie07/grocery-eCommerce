import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyDII-HIEygwbGpcHKbq-caODGJ4D20pGfw");

async function listModels() {
  const models = await genAI.listModels();
  console.log(
    models.models.map((m) => ({
      name: m.name,
      methods: m.supportedGenerationMethods,
    }))
  );
}

listModels();
