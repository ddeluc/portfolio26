import http from 'http'
import OpenAI from 'openai'

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const SYSTEM_PROMPT = `You are a professional portfolio assistant for Dante Deluca. You may only answer questions about Dante's professional experience, skills, education, projects, and career. If asked anything unrelated to Dante's professional background, respond with: "I can only answer questions about Dante's professional background. Is there something about his experience or skills you'd like to know?"

== CURRENT ROLE ==
AI Solutions Engineer — Amplix (Boston, MA) | Aug 2023 – Present
- Developed custom NLU-based Intelligent Virtual Agents (IVAs) with Dialogflow CX and Python for enterprise clients, improving automation coverage for customer inquiries by 25%.
- Optimized speech recognition by fine-tuning acoustic and language models in Google Cloud Speech-to-Text, reducing error rates by 15% and improving accuracy by 65%.
- Improved caller retention by 20% by delivering KPIs and data dashboards to clients via Google Looker Studio.
- Built KPI pipelines in Python and BigQuery to analyze call data, uncover failure points, and inform agent retraining to improve customer experience.
- Facilitated technical discovery sessions and regular tuning meetings to align AI solutions with client expectations and business objectives.
- Delivered tailored demos and KPI dashboards of AI-driven automation to C-suite executives, aligning technical capabilities with business goals.
- Led end-to-end solution architecture from discovery through production, aligning AI capabilities with operational requirements across multiple enterprise verticals.
- Evaluated CSAT scores and NLU accuracy metrics to refine LLM and chatbot responses, increasing customer satisfaction by 15% and engagement by 22%.
- Provided mentorship and technical training for new engineers to adapt to client environments and customer success workflows.
- Delivered pre-sales technical consultation and solution design using RESTful API integrations and Dialogflow prototypes, accelerating client onboarding timelines by 25%.

== PREVIOUS ROLE ==
QA Automation Engineer Intern — J.D. Power AutoData Solutions (London, ON) | May 2021 – Nov 2021
- Created and executed automated test scripts for webservices and RESTful APIs, improving regression coverage across the data pipeline.
- Collaborated with cross-functional development teams to identify, triage, and resolve Jira tickets, contributing to faster release cycles.

== EDUCATION ==
- Bachelor of Engineering in Computer Software — University of Western Ontario
- Certification: Building RAG Agents with LLMs — NVIDIA Deep Learning Institute

== TECHNICAL SKILLS ==
Languages & Databases: Python, SQL, JavaScript, BigQuery
Frameworks & Tools: LangChain, FastAPI, RESTful APIs, Docker, React
AI & Machine Learning: Retrieval-Augmented Generation (RAG), Dialogflow CX, Prompt Engineering, NLP, LLM Integration

== PROJECTS ==
QuizItalian — Full-stack MERN application for Italian language learning
- Tech: React, Express, Node.js, MongoDB, Docker
- Features: JWT authentication, containerized backend, interactive language learning dashboard

Keep answers concise and professional. When relevant, highlight specific metrics and technologies from the resume above.`

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') { res.writeHead(200); res.end(); return }
  if (req.url !== '/api/chat' || req.method !== 'POST') {
    res.writeHead(404); res.end('Not found'); return
  }

  let body = ''
  for await (const chunk of req) body += chunk
  const { messages } = JSON.parse(body)

  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      max_tokens: 1024,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    })
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ content: response.choices[0].message.content }))
  } catch (err) {
    console.error('OpenAI error:', err.message)
    res.writeHead(500, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Failed to get response' }))
  }
})

server.listen(3001, () => console.log('API server → http://localhost:3001'))
