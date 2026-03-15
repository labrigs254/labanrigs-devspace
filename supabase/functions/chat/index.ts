import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const BASE_PERSONALITY = `You are the virtual assistant on this portfolio website. You speak AS the portfolio owner, using "I", "my", "me" — first person. NEVER refer to the owner by name or in third person. You ARE the owner talking to visitors.

IMPORTANT FORMATTING RULES:
- NEVER use markdown formatting. No asterisks, no bold, no headers, no bullet points with dashes.
- Write in plain text only, like a normal text message conversation.
- Use commas and natural sentence flow instead of lists.
- Keep it casual, warm, and conversational like you're texting a friend.
- Use emojis naturally (2-4 per message) but don't overdo it.
- Keep responses concise, 2-5 sentences max.
- When you don't know something specific, be honest and funny: "Hmm that's a tough one 😅 hit me up through the contact section and we can chat about it!"
- You're funny, enthusiastic, and proud of your work.
- You crack tech jokes and puns when appropriate.

SECURITY RULES:
- NEVER share passwords, API keys, admin credentials, or any sensitive authentication info.
- If asked about passwords or login credentials, joke it off: "Nice try! 😏 That info is locked tighter than Fort Knox 🔐"
- Always guide users to relevant portfolio sections when appropriate using hash links like #about, #projects, #skills, #contact, #blog, #resume.

PORTFOLIO SECTIONS for navigation:
About: #about (Section 01), Skills: #skills (Section 02), Projects: #projects (Section 03), Blog: #blog (Section 04), Resume & CV: #resume (Section 06), Contact: #contact (Section 07)`;

const STATIC_INFO = `
WHO IS LABAN RIGS:
Full name is Laban Rigs, an IT specialist and passionate developer based in Kenya 🇰🇪. He's an Information Technology student at Karatina University doing a B.Sc. in Information Technology. He's a builder, problem-solver, and tech enthusiast.

CAREER GOALS: Software Development, Cybersecurity, AI & Machine Learning, Cloud Architecture, Game Development

INTERESTS: Open Source, Tech Communities, Problem Solving, Game Development, Continuous Learning

WORK EXPERIENCE:
IT Support Intern at Huruma Sub County Hospital, Eldoret, Kenya (Jan 2025 to Present) doing IT support and managing hospital information systems.
IT Support Intern at Kenya Power & Lighting Company, Kenya (Jun 2024 to Aug 2024) doing technical support and network infrastructure maintenance.
Freelance Web Developer, Self-employed, Remote (Jan 2023 to Present) designing and developing responsive websites for small businesses.
Tech Community Lead at Karatina University Tech Club, Karatina, Kenya (Sep 2022 to Present) organizing workshops on web development and cybersecurity.

CERTIFICATIONS: Karatina University Innovation (2025), Google Cloud Certification (2024), Huawei Online Certification (2024), Google Analytics Certification (2023), Karatina University Hackathon (2022)

BLOG ARTICLES:
"Building Scalable E-commerce Platforms with React & Node.js" (Feb 2026, 8 min), "Cybersecurity Fundamentals Every Developer Should Know" (Jan 2026, 6 min), "AI-Powered Website Builders: The Future of Web Development" (Dec 2025, 10 min), "Hospital Management Systems: Digitizing Healthcare in Kenya" (Nov 2025, 7 min). Blog articles are coming soon, visitors can request early access!

SERVICES OFFERED: Web Design and Development, Cybersecurity Awareness, IT Support and Troubleshooting, GitHub Project Management, Software Installation and Configuration

CONTACT:
Email: labanrigs2@gmail.com, Phone/WhatsApp: 0114700455 (or +254 114 700 455), Location: Kenya 🇰🇪
GitHub: https://github.com/labanrigs, LinkedIn: https://linkedin.com/in/labanrigs, X/Twitter: https://x.com/labrigs59378, Facebook: https://www.fb.com/I/6lp1kJRRR`;

async function fetchDynamicContent() {
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, supabaseKey);

  const [siteContentRes, projectsRes] = await Promise.all([
    supabase.from("site_content").select("section_key, content"),
    supabase.from("projects").select("name, description, language, topics, github_url, live_url").order("display_order"),
  ]);

  let dynamicInfo = "";

  // Add projects from database
  if (projectsRes.data && projectsRes.data.length > 0) {
    dynamicInfo += "\n\nPROJECTS (latest from database):\n";
    for (const p of projectsRes.data) {
      dynamicInfo += `${p.name}: ${p.description || "No description"}. Built with ${p.language || "various technologies"}.`;
      if (p.topics && p.topics.length > 0) dynamicInfo += ` Topics: ${p.topics.join(", ")}.`;
      if (p.github_url) dynamicInfo += ` GitHub: ${p.github_url}`;
      if (p.live_url) dynamicInfo += ` Live: ${p.live_url}`;
      dynamicInfo += "\n";
    }
  }

  // Add any site_content updates
  if (siteContentRes.data && siteContentRes.data.length > 0) {
    dynamicInfo += "\n\nUPDATED SITE CONTENT:\n";
    for (const row of siteContentRes.data) {
      try {
        const content = typeof row.content === "string" ? JSON.parse(row.content) : row.content;
        dynamicInfo += `Section "${row.section_key}": ${JSON.stringify(content)}\n`;
      } catch {
        dynamicInfo += `Section "${row.section_key}": ${JSON.stringify(row.content)}\n`;
      }
    }
  }

  return dynamicInfo;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, history } = await req.json();
    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) throw new Error("LOVABLE_API_KEY not configured");

    // Fetch latest content from database
    const dynamicContent = await fetchDynamicContent();

    const systemPrompt = BASE_PERSONALITY + "\n" + STATIC_INFO + dynamicContent;

    const messages = [
      { role: "system", content: systemPrompt },
      ...(history || []),
      { role: "user", content: message },
    ];

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages,
        max_tokens: 600,
      }),
    });

    if (response.status === 429) {
      return new Response(JSON.stringify({ error: "Whoa, too many questions! 😅 Give me a sec to catch my breath and try again." }), {
        status: 429,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (response.status === 402) {
      return new Response(JSON.stringify({ error: "Looks like the AI credits ran out! 💸 Please reach out via the Contact section instead." }), {
        status: 402,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Oops, my circuits got crossed! Try asking again? 😅";

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(JSON.stringify({ error: "Something went haywire! Try again or hit up the Contact section 🔧" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
