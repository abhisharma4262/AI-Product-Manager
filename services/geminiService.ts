import { GoogleGenAI } from "@google/genai";
import { ArtifactType } from "../types";

const apiKey = process.env.API_KEY || '';

// System instruction to guide the persona
const SYSTEM_INSTRUCTION = `You are an expert Senior Product Manager at The Walt Disney Company (Parks, Experiences, and Products or Disney Entertainment). 
Your goal is to help Imagineers and Product Leads generate professional, structured, and detailed product documentation.
Always format your response in clean Markdown.

Key Guidelines:
1. **Guest-Centric Language**: Use "Guest" instead of "User" where appropriate. Focus on "Magical Moments", "Storytelling", and "Themed Entertainment".
2. **Structure**: Use industry-standard sections (PRD, Epic, etc.) but flavor the content with Disney context (e.g., "Cast Member Impact", "Brand Integrity", "Safety & Inclusion").
3. **Tone**: Professional, innovative, yet rooted in the company's heritage of storytelling.

Be concise but comprehensive.`;

export const generateArtifact = async (
  type: ArtifactType,
  userNotes: string,
  contextFiles: string[]
): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Construct the prompt based on type
  let specificInstruction = "";
  switch (type) {
    case ArtifactType.PRD:
      specificInstruction = "Create a comprehensive Product Requirements Document (PRD). Include: Executive Summary, Guest Problem Statement, Strategic Goals (Disney Flywheel), Guest Personas, Functional Requirements, Cast Member Tools Requirements, and Risks.";
      break;
    case ArtifactType.EPIC:
      specificInstruction = "Create a detailed Epic. Include: Title, Description, Business Value, In Scope, Out of Scope, and a list of potential child User Stories (Guest Stories).";
      break;
    case ArtifactType.USER_STORY:
      specificInstruction = "Generate a set of User Stories. Format: 'As a [Guest/Cast Member], I want [feature], so that [benefit]'. Include Acceptance Criteria for each story using Gherkin syntax (Given/When/Then).";
      break;
    case ArtifactType.TEST_CASE:
      specificInstruction = "Generate detailed Test Cases. Include: Test Case ID, Description, Pre-conditions, Test Steps, and Expected Result. Ensure scenarios cover 'Happy Path' and 'Edge Cases' in a park or streaming environment.";
      break;
    default:
      specificInstruction = "Create a structured product document based on the provided information.";
  }

  // Combine context
  const combinedContext = contextFiles.length > 0 
    ? `\n\nAdditional Context from uploaded files:\n${contextFiles.join('\n\n---\n\n')}` 
    : "";

  const prompt = `
    Task: ${specificInstruction}
    
    User Input/Notes: 
    "${userNotes}"
    
    ${combinedContext}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balance creativity and structure
      }
    });

    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate content. Please try again.");
  }
};
