import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route to generate personalized profile using Gemini
  app.post("/api/generate-profile", async (req, res) => {
    try {
      const { location, industryType, currentMitigation } = req.body;

      if (!location || !industryType) {
        return res.status(400).json({
          error: "Missing required parameters: location and industryType are required."
        });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(401).json({
          error: "GEMINI_API_KEY is not configured on the server. Please add your Gemini API key in Settings > Secrets in the AI Studio UI to enable real-time generation."
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });

      const prompt = `
        You are an expert in the Blue Economy, coastal climate resilience, gender-lens finance, and physical & transitional risk modeling for micro, small, and medium enterprises (MSMEs) in Indonesia.
        Your goal is to build an AI Assessment Tool that upskills SMEs, generates customized diagnostic questions to assess their current state, and evaluates them through a Blue Economy and IIX Values lens.
        
        Analyze the enterprise based on these inputs:
        - Location in Indonesia: "${location}"
        - Industry Type: "${industryType}" (e.g., seaweed cultivation, artisanal fisheries, mangrove crab farming, marine processing, ecotourism)
        - Current Climate Mitigation Strategies: "${currentMitigation || "None or traditional methods only"}"

        Generate a high-quality report containing diagnostic evaluation questions, strategic outlook, and risk profiles. Format all description fields in rich Markdown where applicable.
        
        The evaluation questions are critical. Create exactly 5 highly specific diagnostic questions that an evaluator or the SME themselves can answer to evaluate the company's preparedness from a Blue Economy lens.
        For each question, map it to a specific evaluation criterion (e.g., "IIX Values: Gender Equality", "Last-Mile Vulnerability", "Value Chain Security", "Physical Hazard Preparedness", "Transition & Export Compliance"). Add a "contextualTip" explaining how the SME can upskill or improve this specific metric.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              evaluationQuestions: {
                type: Type.ARRAY,
                description: "Exactly 5 targeted diagnostic questions to evaluate the company from a blue economy lens.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    criterion: { type: Type.STRING, description: "The evaluation category (e.g. IIX Values: Gender Equality, Last-Mile Vulnerability, etc.)" },
                    question: { type: Type.STRING, description: "The diagnostic question designed for this specific SME." },
                    contextualTip: { type: Type.STRING, description: "A highly actionable tip or advice to help the SME upskill and improve this aspect." }
                  },
                  required: ["criterion", "question", "contextualTip"]
                }
              },
              strategicOutlook: {
                type: Type.STRING,
                description: "A comprehensive strategic outlook, explaining how the SME can refine their climate resilience, align with impact investors, and upskill their workers (Markdown format)."
              },
              blueprint: { 
                type: Type.STRING, 
                description: "Sectoral Value Chain Positioning analysis. Detail where the SME fits, key regional dependencies, and gender-lens barriers (Markdown format)." 
              },
              climateRisks: { 
                type: Type.STRING, 
                description: "Physical Hazard Exposure assessment. Analyze specific hazards (sea level rise, ocean warming) for this location under IPCC scenarios (Markdown format)." 
              },
              transitionRisks: { 
                type: Type.STRING, 
                description: "Transitional Risk & Compliance mapping. Discuss regulatory shifts, export compliance, and blue taxonomy criteria (Markdown format)." 
              },
              summary: { 
                type: Type.STRING, 
                description: "A 2-3 sentence executive summary of the overall assessment." 
              },
              enterpriseScore: { 
                type: Type.INTEGER, 
                description: "An estimated initial Resilience & Investment Readiness Score from 1 to 100." 
              }
            },
            required: [
              "evaluationQuestions",
              "strategicOutlook",
              "blueprint",
              "climateRisks",
              "transitionRisks",
              "summary",
              "enterpriseScore"
            ]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response received from Gemini.");
      }

      const reportData = JSON.parse(text.trim());
      res.json(reportData);
    } catch (error: any) {
      console.error("Error generating profile:", error);
      res.status(500).json({
        error: error.message || "An unexpected error occurred while generating the profile."
      });
    }
  });

  // Vite middleware for development or serving built files in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
