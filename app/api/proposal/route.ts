import {GoogleGenAI, Type} from '@google/genai';
import {NextRequest, NextResponse} from 'next/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {industry, energySource, annualConsumption, climateGoal} = body;

    if (!industry || !energySource || !annualConsumption || !climateGoal) {
      return NextResponse.json(
        {error: 'Missing required energy parameters for consultation.'},
        {status: 400}
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('GEMINI_API_KEY is not configured for proposal generation.');
      return NextResponse.json(
        {error: 'AI consultation is not configured for this deployment.'},
        {status: 503}
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const prompt = `Generate a commercial energy strategy proposal for a client with the following profile:
- Industry Segment: ${industry}
- Primary Power Source Mix: ${energySource}
- Annual Consumption: ${annualConsumption} MWh
- Primary Enterprise Objective / Climate Goal: ${climateGoal}

Provide a comprehensive, high-end commercial carbon strategy and smart automation roadmap for the corporate board. Use clean, professional language emphasizing predictive analytics, energy efficiency, batteries, peak-shaving, and financial payback.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction:
          "You are the chief AI Enterprise Energy Architect for Aetheris. Your role is to formulate custom-engineered decarbonization plans, predictive peak-shaving strategies, grid-arbitrage designs, and actionable battery storage plans for high-value enterprise clients. Always speak with exceptional industry authority. Respond with a strictly structured JSON object adhering exactly to the requested schema. Do not include markdown blocks like ```json in your response, return ONLY raw JSON.",
        temperature: 0.25,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: {
              type: Type.STRING,
              description:
                'A professional, inspiring, data-backed 3-sentence summary of how Aetheris can optimize their operation.',
            },
            estimatedCostSavingsPercent: {
              type: Type.INTEGER,
              description:
                'Realistic percentage of total energy spend saved (typically between 15 and 45).',
            },
            estimatedCarbonReductionPercent: {
              type: Type.INTEGER,
              description:
                'Realistic percentage of Scope 1 & 2 carbon footprints minimized (typically between 20 and 60).',
            },
            paybackMonths: {
              type: Type.INTEGER,
              description:
                'Estimated hardware + software capitalization return-on-investment period in months (typically between 14 and 36).',
            },
            actions30Days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: {
                    type: Type.STRING,
                    description:
                      "Action title (e.g., 'Deploy IoT Load Balancer' or 'Initiate Predictive HVAC scheduling').",
                  },
                  description: {
                    type: Type.STRING,
                    description:
                      'How this action is achieved by Aetheris and the expected operational adjustment.',
                  },
                  impact: {
                    type: Type.STRING,
                    description: 'High, Medium, or Low',
                  },
                },
                required: ['title', 'description', 'impact'],
              },
              description:
                'Three immediate physical or software steps to execute within the first 30 days.',
            },
            actions90Days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: {
                    type: Type.STRING,
                    description:
                      "Action title (e.g., 'Battery Microgrid Coupling' or 'Grid-arbitrage algorithms activation').",
                  },
                  description: {
                    type: Type.STRING,
                    description:
                      'The architectural installation or automated policy rollout planned for months 2-3.',
                  },
                  impact: {
                    type: Type.STRING,
                    description: 'High, Medium, or Low',
                  },
                },
                required: ['title', 'description', 'impact'],
              },
              description: 'Three strategic milestones to achieve within 90 days.',
            },
            recommendedTech: {
              type: Type.ARRAY,
              items: {type: Type.STRING},
              description:
                "Specific hardware configurations recommended (e.g., '250kW/500kWh LFP Battery Energy Storage System', 'Aetheris Edge Node V3 IoT Gateway', 'Scope 3 API Integrator').",
            },
          },
          required: [
            'executiveSummary',
            'estimatedCostSavingsPercent',
            'estimatedCarbonReductionPercent',
            'paybackMonths',
            'actions30Days',
            'actions90Days',
            'recommendedTech',
          ],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('No response text received from Gemini API.');
    }

    const parsedData = JSON.parse(text.trim());
    return NextResponse.json(parsedData);
  } catch (error: unknown) {
    console.error('Gemini proposal generation error:', error);
    return NextResponse.json(
      {error: 'Failed to generate dynamic plan. Please try again.'},
      {status: 500}
    );
  }
}
