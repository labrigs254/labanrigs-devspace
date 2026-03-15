
-- Create site_content table for editable portfolio sections
CREATE TABLE public.site_content (
  section_key TEXT PRIMARY KEY,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Anyone can read
CREATE POLICY "Anyone can read site content" ON public.site_content
  FOR SELECT USING (true);

-- Only admins can update
CREATE POLICY "Admins can update site content" ON public.site_content
  FOR UPDATE USING (public.is_admin(auth.uid()));

-- Only admins can insert
CREATE POLICY "Admins can insert site content" ON public.site_content
  FOR INSERT WITH CHECK (public.is_admin(auth.uid()));

-- Only admins can delete
CREATE POLICY "Admins can delete site content" ON public.site_content
  FOR DELETE USING (public.is_admin(auth.uid()));

-- Seed with current hardcoded data
INSERT INTO public.site_content (section_key, content) VALUES
('hero', '{
  "name": "Laban Rigs",
  "roles": ["Software Developer","Systems Designer","IT Solutions Architect","Full-Stack Developer","AI & ML Explorer","Cloud Architect","IT Support Specialist","Open Source Contributor","Cybersecurity Enthusiast","Web Developer","Database Administrator","Network Engineer","Tech Community Lead","Freelance Developer","UI/UX Designer","DevOps Engineer","Mobile App Developer","IT Consultant","Game Developer"],
  "greeting": "Welcome! I''m",
  "subtitle": "👋 Nice to meet you! Let''s build something amazing.",
  "bio": "An Information Technology student at Karatina University passionate about software development, cybersecurity, and creating impactful digital experiences. Always learning, always building.",
  "university": "Karatina University"
}'::jsonb),

('about', '{
  "paragraphs": [
    "I''m Laban Rigs, a passionate Information Technology student at Karatina University with a strong foundation in software development, networking, and cybersecurity.",
    "I enjoy solving complex problems through code and building applications that make a real-world impact. My journey in tech has equipped me with skills across full-stack development, database management, and modern development practices.",
    "When I''m not coding, I''m exploring emerging technologies like AI/ML, cloud computing, and contributing to open-source projects."
  ],
  "cards": [
    {"icon": "GraduationCap", "title": "Education", "text": "B.Sc. Information Technology\nKaratina University, Kenya", "color": "text-primary"},
    {"icon": "Target", "title": "Career Goals", "text": "Software Development, Cybersecurity, AI & Machine Learning, Cloud Architecture, Game Development", "color": "text-pink"},
    {"icon": "Lightbulb", "title": "Interests", "text": "Open Source, Tech Communities, Problem Solving, Game Development, Continuous Learning", "color": "text-primary"}
  ]
}'::jsonb),

('skills', '{
  "categories": [
    {"title": "Programming Languages", "skills": [{"name": "Python", "level": 85},{"name": "JavaScript", "level": 80},{"name": "Java", "level": 70},{"name": "C++", "level": 60},{"name": "TypeScript", "level": 75}]},
    {"title": "Web Technologies", "skills": [{"name": "React", "level": 80},{"name": "HTML/CSS", "level": 90},{"name": "Node.js", "level": 70},{"name": "Tailwind CSS", "level": 85},{"name": "Next.js", "level": 65}]},
    {"title": "Databases", "skills": [{"name": "MySQL", "level": 75},{"name": "PostgreSQL", "level": 70},{"name": "MongoDB", "level": 65},{"name": "Firebase", "level": 60}]},
    {"title": "Tools & Platforms", "skills": [{"name": "Git & GitHub", "level": 85},{"name": "Docker", "level": 55},{"name": "VS Code", "level": 90},{"name": "Linux", "level": 70}]}
  ],
  "marqueeRow1": ["React","TypeScript","Next.js","Tailwind CSS","Node.js","Python","Docker","PostgreSQL","Firebase","Git"],
  "marqueeRow2": ["Figma","Linux","MongoDB","Java","C++","AWS","Vercel","GraphQL","Redis","Prisma","Unity","Game Dev"]
}'::jsonb),

('blog', '{
  "articles": [
    {"id": 1, "title": "Building Scalable E-commerce Platforms with React & Node.js", "excerpt": "A deep dive into the architecture behind WITHYOU — from product catalogs to payment integration and real-time inventory management.", "date": "Feb 2026", "readTime": "8 min read", "tags": ["React","Node.js","E-commerce"]},
    {"id": 2, "title": "Cybersecurity Fundamentals Every Developer Should Know", "excerpt": "Common vulnerabilities, secure coding practices, and how to protect your web applications from the most frequent attack vectors.", "date": "Jan 2026", "readTime": "6 min read", "tags": ["Security","Web Dev","Best Practices"]},
    {"id": 3, "title": "AI-Powered Website Builders: The Future of Web Development", "excerpt": "How RIGS AI leverages machine learning to automate website creation and management — lessons learned from building an AI platform.", "date": "Dec 2025", "readTime": "10 min read", "tags": ["AI","Machine Learning","Automation"]},
    {"id": 4, "title": "Hospital Management Systems: Digitizing Healthcare in Kenya", "excerpt": "The journey of building NOVA — tackling real-world challenges in healthcare administration through technology.", "date": "Nov 2025", "readTime": "7 min read", "tags": ["Healthcare","Full-Stack","Kenya"]}
  ]
}'::jsonb),

('resume', '{
  "experiences": [
    {"role": "IT Support Intern", "company": "Huruma Sub County Hospital, Eldoret", "location": "Eldoret, Kenya", "period": "Jan 2025 – Present", "description": "Providing IT support, managing hospital information systems, maintaining network infrastructure, and ensuring data security across departments."},
    {"role": "IT Support Intern", "company": "Kenya Power & Lighting Company", "location": "Kenya", "period": "Jun 2024 – Aug 2024", "description": "Provided technical support, maintained network infrastructure, and assisted in deploying software solutions across departments."},
    {"role": "Freelance Web Developer", "company": "Self-employed", "location": "Remote", "period": "Jan 2023 – Present", "description": "Designed and developed responsive websites for small businesses using React, Tailwind CSS, and Node.js. Delivered 5+ client projects."},
    {"role": "Tech Community Lead", "company": "Karatina University Tech Club", "location": "Karatina, Kenya", "period": "Sep 2022 – Present", "description": "Organized workshops on web development and cybersecurity. Mentored junior students in programming fundamentals."}
  ],
  "certifications": [
    {"name": "Karatina University Innovation", "issuer": "Karatina University", "year": "2025"},
    {"name": "Google Cloud Certification", "issuer": "Google Cloud", "year": "2024"},
    {"name": "Huawei Online Certification", "issuer": "Huawei", "year": "2024"},
    {"name": "Google Analytics Certification", "issuer": "Google", "year": "2023"},
    {"name": "Karatina University Hackathon", "issuer": "Karatina University", "year": "2022"}
  ]
}'::jsonb),

('contact', '{
  "intro": "I''m currently looking for new opportunities and collaborations. Whether you have a project idea, a question, or just want to say hi — my inbox is always open!",
  "contactInfo": [
    {"icon": "Mail", "text": "labanrigs2@gmail.com", "href": "mailto:labanrigs2@gmail.com"},
    {"icon": "Phone", "text": "0114700455", "href": "https://wa.me/254114700455"},
    {"icon": "MapPin", "text": "Kenya", "href": null}
  ],
  "socialLinks": [
    {"icon": "Github", "href": "https://github.com/labanrigs", "label": "GitHub"},
    {"icon": "Linkedin", "href": "https://linkedin.com/in/labanrigs", "label": "LinkedIn"},
    {"icon": "Twitter", "href": "https://x.com/labrigs59378", "label": "X / Twitter"},
    {"icon": "Facebook", "href": "https://www.fb.com/I/6lp1kJRRR", "label": "Facebook"}
  ]
}'::jsonb),

('footer', '{
  "socialLinks": [
    {"icon": "Github", "href": "https://github.com/labanrigs"},
    {"icon": "Linkedin", "href": "https://linkedin.com/in/labanrigs"},
    {"icon": "Twitter", "href": "https://x.com/labrigs59378"},
    {"icon": "Facebook", "href": "https://www.fb.com/I/6lp1kJRRR"}
  ]
}'::jsonb);
