"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

export async function generateEmbedding(text: string): Promise<number[] | null> {
  if (!apiKey) return null;
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent(text);
    return result.embedding.values;
  } catch (error) {
    console.warn("Embedding skipped (falling back to non-vector save):", error);
    return null;
  }
}

export async function buildFreelancerEmbeddingText(niche: string, bio: string, skills: string[]) {
  return `Niche: ${niche}\nBio: ${bio}\nSkills: ${skills.join(", ")}`;
}

export async function buildJobEmbeddingText(title: string, description: string) {
  return `Job Title: ${title}\nDescription: ${description}`;
}
