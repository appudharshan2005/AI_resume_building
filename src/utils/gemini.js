// ─────────────────────────────────────────────────────────────────
// Gemini AI Utilities — uses gemini-2.0-flash (FREE tier)
// All functions are exported async; errors include actionable messages.
// ─────────────────────────────────────────────────────────────────

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY || '';
const MODEL   = 'gemini-2.0-flash';
const URL     = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

// ── Core fetch wrapper ────────────────────────────────────────────
async function callGemini(prompt) {
  const key = API_KEY.trim();

  if (!key || key === 'your_gemini_api_key_here') {
    throw new Error(
      'Gemini API key is missing.\n\n' +
      'Steps to fix:\n' +
      '1. Get a free key at https://aistudio.google.com/apikey\n' +
      '2. Create a .env file in your project root\n' +
      '3. Add:  REACT_APP_GEMINI_API_KEY=your_key_here\n' +
      '4. Restart:  npm start'
    );
  }

  let res;
  try {
    res = await fetch(`${URL}?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
      }),
    });
  } catch {
    throw new Error('Network error. Check your internet connection and try again.');
  }

  if (!res.ok) {
    let detail = '';
    try { detail = (await res.json())?.error?.message || ''; } catch {}
    if (res.status === 400) throw new Error(`Invalid request (400). Check your API key.\n${detail}`);
    if (res.status === 403) throw new Error(`API key rejected (403). Make sure the Generative Language API is enabled.\n${detail}`);
    if (res.status === 429) throw new Error('Rate limit reached (429). Wait 30 seconds and try again.');
    throw new Error(`Gemini error (HTTP ${res.status}): ${detail}`);
  }

  const json = await res.json();
  // Check for safety blocks
  const candidate = json.candidates?.[0];
  if (candidate?.finishReason === 'SAFETY') throw new Error('Response blocked by Gemini safety filters. Try rephrasing.');
  const text = candidate?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned an empty response. Please try again.');
  return text;
}

// ── JSON parser with fallback extraction ──────────────────────────
function parseJSON(raw) {
  // 1. Strip markdown fences
  let clean = raw.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  try { return JSON.parse(clean); } catch {}
  // 2. Extract first {...} or [...]
  const obj = clean.match(/\{[\s\S]*\}/);
  const arr = clean.match(/\[[\s\S]*\]/);
  const match = obj || arr;
  if (match) { try { return JSON.parse(match[0]); } catch {} }
  return null;
}

// ── 1. Test connection ────────────────────────────────────────────
export async function testAPIKey() {
  return callGemini('Reply with exactly this text and nothing else: "Gemini AI is connected!"');
}

// ── 2. Enhance a single bullet point ─────────────────────────────
export async function enhanceBullet(text, jobTitle) {
  if (!text?.trim()) throw new Error('Please write something in the bullet point first.');
  const prompt = `You are an expert resume writer. Rewrite this job description bullet point for a "${jobTitle || 'professional'}" role.
Rules: use a strong action verb, add quantifiable results where possible, keep it under 20 words, be ATS-friendly.
Return ONLY the improved bullet text — no labels, no quotes, no explanation.

Original: ${text}`;
  return callGemini(prompt);
}

// ── 3. Generate professional summary ─────────────────────────────
export async function generateSummary(resumeData) {
  const expList = resumeData.experience?.map(e => `${e.position} at ${e.company}`).join(', ') || 'entry level';
  const prompt = `Write a 3-sentence professional resume summary.
Target Role: ${resumeData.jobTitle || 'Professional'}
Industry: ${resumeData.industry || 'General'}
Skills: ${resumeData.skills?.slice(0, 8).join(', ') || 'N/A'}
Experience: ${expList}

Rules: Be specific and confident. Do NOT start with "I". Do NOT use the person's name.
Return ONLY the 3-sentence paragraph — no labels, no quotes.`;
  return callGemini(prompt);
}

// ── 4. Recommend best resume template ────────────────────────────
export async function recommendTemplate(resumeData) {
  const prompt = `You are a resume design expert. Pick the BEST template for this profile.
Templates: Modern, Classic, Creative, Minimal, Executive

Profile:
- Job Title: ${resumeData.jobTitle || 'Unknown'}
- Industry: ${resumeData.industry || 'Unknown'}
- Number of jobs: ${resumeData.experience?.length || 0}
- Skills: ${resumeData.skills?.slice(0, 5).join(', ') || 'N/A'}

Return ONLY this JSON (no markdown, no extra text):
{"recommended":"Modern","reason":"One specific sentence explaining why","alternatives":["Classic","Minimal"],"tips":["Tip 1","Tip 2"]}`;
  const raw = await callGemini(prompt);
  return parseJSON(raw) || { recommended: 'Modern', reason: 'Versatile for most professional roles', alternatives: ['Classic'], tips: [] };
}

// ── 5. ATS score analysis ─────────────────────────────────────────
export async function analyzeATS(resumeText, jobDescription) {
  if (!jobDescription?.trim()) throw new Error('Please paste a job description first.');
  const prompt = `You are an ATS expert. Analyze the resume against the job description.
Resume: ${resumeText.slice(0, 1800)}
Job Description: ${jobDescription.slice(0, 900)}

Return ONLY this JSON (no markdown):
{"score":75,"missingKeywords":["word1","word2","word3"],"presentKeywords":["word4","word5"],"suggestions":["suggestion1","suggestion2","suggestion3"],"verdict":"Good match","strengthAreas":["area1","area2"]}

score must be 0-100. Include 3-6 keywords in each list. Provide 3-5 suggestions.`;
  const raw = await callGemini(prompt);
  return parseJSON(raw) || {
    score: 0, missingKeywords: [], presentKeywords: [],
    suggestions: ['Analysis failed — please try again.'],
    verdict: 'Unknown', strengthAreas: [],
  };
}

// ── 6. Suggest skills ─────────────────────────────────────────────
export async function suggestSkills(jobTitle, existingSkills = []) {
  if (!jobTitle?.trim()) throw new Error('Please enter your target job title first.');
  const prompt = `List 10 high-demand skills for a "${jobTitle}" role in 2025.
Do NOT include these already-listed skills: ${existingSkills.join(', ') || 'none'}.
Return ONLY a JSON array of 10 strings (no markdown):
["Skill1","Skill2","Skill3","Skill4","Skill5","Skill6","Skill7","Skill8","Skill9","Skill10"]`;
  const raw = await callGemini(prompt);
  const result = parseJSON(raw);
  return Array.isArray(result) ? result : [];
}

// ── 7. Tailor resume for job posting ─────────────────────────────
export async function tailorResume(resumeData, jobDescription) {
  if (!jobDescription?.trim()) throw new Error('Please paste a job description first.');
  const prompt = `Give 5 specific, actionable tips to tailor this resume for this job posting.
Resume: Role: ${resumeData.jobTitle}, Skills: ${resumeData.skills?.join(', ')}, Summary: ${(resumeData.summary || '').slice(0, 200)}
Job Description: ${jobDescription.slice(0, 700)}

Return ONLY a JSON array of exactly 5 strings (no markdown):
["Tip 1","Tip 2","Tip 3","Tip 4","Tip 5"]`;
  const raw = await callGemini(prompt);
  const result = parseJSON(raw);
  return Array.isArray(result) ? result : ['Could not generate tips. Please check your API key.'];
}

// ── 8. Generate project description ──────────────────────────────
export async function generateProjectDesc(projectName, techStack) {
  if (!projectName?.trim()) throw new Error('Please enter the project name first.');
  const prompt = `Write a 2-sentence resume project description for "${projectName}" built with ${techStack || 'modern technologies'}.
Sentence 1: what the project does. Sentence 2: your role and its impact.
Return ONLY the 2 sentences — no labels, no quotes.`;
  return callGemini(prompt);
}
