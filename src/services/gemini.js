import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

async function askGemini(prompt) {
  if (!genAI) throw new Error("Gemini API key is missing. Add VITE_GEMINI_API_KEY to your .env file.");
  const model = genAI.getGenerativeModel({ model: "gemini-3.6-flash" });
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  if (!text?.trim()) throw new Error("Gemini returned an empty response. Please try again.");
  return text;
}

export async function generateBlog({
  topic,
  keywords,
  tone,
  length,
}) {
  const prompt = `
You are an expert SEO blog writer.

Create a high-quality original blog post.

Topic:
${topic}

Keywords:
${keywords || "Use relevant SEO keywords"}

Tone:
${tone}

Length:
${length}

Return:

TITLE:

SEO TITLE:

META DESCRIPTION:

SLUG:

INTRODUCTION:

MAIN CONTENT:

Use clear headings and subheadings.

Include:
- Useful explanations
- Bullet points
- Practical examples
- SEO-friendly keywords

CONCLUSION:

FAQ:

Create 5 useful frequently asked questions with answers.

Make the article engaging, informative, original and easy to read.
`;

  return askGemini(prompt);
}

export async function improveBlog(content, action) {
  if (!content?.trim()) throw new Error("Add some content before using an AI writing tool.");
  return askGemini(`Act as an expert editor. ${action} the following blog while preserving its meaning, headings, and useful details. Return only the revised blog.\n\n${content}`);
}