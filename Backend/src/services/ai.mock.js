/**
 * Mock AI Service for local development
 * Replace with real API calls when you have a valid GOOGLE_GENAI_API_KEY
 */

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    return {
        matchScore: Math.floor(Math.random() * 40) + 60, // 60-100
        title: extractJobTitle(jobDescription),
        technicalQuestions: [
            {
                question: "Explain the difference between async/await and Promises",
                intention: "Assess understanding of asynchronous JavaScript patterns",
                answer: "async/await is syntactic sugar built on top of Promises. It allows writing asynchronous code that looks synchronous, making it easier to read and debug. While Promises use .then() chains, async/await uses try/catch blocks similar to synchronous code."
            },
            {
                question: "How would you optimize a React component for performance?",
                intention: "Evaluate knowledge of React optimization techniques",
                answer: "Use React.memo for functional components, implement useMemo and useCallback hooks, code splitting with React.lazy, virtualization for large lists, and avoid unnecessary re-renders by proper state management."
            },
            {
                question: "Design a caching strategy for an API-driven application",
                intention: "Assess system design and caching knowledge",
                answer: "Implement multi-level caching: browser cache (localStorage), application state cache (Redux/Context), HTTP caching headers, and server-side caching. Use cache invalidation strategies like TTL, event-based invalidation, or stale-while-revalidate patterns."
            }
        ],
        behavioralQuestions: [
            {
                question: "Tell me about a time you had to work with a difficult team member",
                intention: "Assess interpersonal and conflict resolution skills",
                answer: "Describe a specific situation, your approach to understanding their perspective, the steps you took to resolve the conflict (communication, finding common ground), and the positive outcome. Show empathy and professionalism."
            },
            {
                question: "How do you stay updated with the latest technology trends?",
                intention: "Evaluate commitment to continuous learning",
                answer: "Mention specific resources (blogs, courses, conferences, GitHub), projects you've worked on with new tech, contributions to open source, or side projects. Show genuine interest in growth."
            }
        ],
        skillGaps: [
            {
                skill: "System Design",
                severity: "high"
            },
            {
                skill: "Advanced TypeScript",
                severity: "medium"
            },
            {
                skill: "AWS Cloud Services",
                severity: "low"
            }
        ],
        preparationPlan: [
            {
                day: 1,
                focus: "JavaScript Fundamentals & Async Patterns",
                tasks: [
                    "Review Promises, async/await, event loop",
                    "Practice callback vs Promise vs async/await patterns",
                    "Solve LeetCode problems on async operations"
                ]
            },
            {
                day: 2,
                focus: "React Deep Dive",
                tasks: [
                    "Study React hooks (useState, useEffect, useContext, useMemo, useCallback)",
                    "Understand component lifecycle and re-render optimization",
                    "Build a small project with proper state management"
                ]
            },
            {
                day: 3,
                focus: "System Design Basics",
                tasks: [
                    "Learn about scalability, load balancing, caching",
                    "Study database design and indexing strategies",
                    "Review common architectural patterns"
                ]
            }
        ]
    }
}

async function generateResumePdf({ resume, jobDescription, selfDescription }) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 8.5in; height: 11in; margin: 0 auto; padding: 0.5in; }
        .header { border-bottom: 3px solid #0066cc; padding-bottom: 10px; margin-bottom: 20px; }
        .name { font-size: 24px; font-weight: bold; color: #0066cc; }
        .contact { font-size: 12px; color: #666; margin-top: 5px; }
        .section { margin-bottom: 15px; }
        .section-title { font-size: 14px; font-weight: bold; color: #0066cc; border-bottom: 1px solid #0066cc; padding-bottom: 5px; margin-bottom: 8px; }
        .job-item { margin-bottom: 10px; font-size: 11px; }
        .job-title { font-weight: bold; }
        .company { font-style: italic; color: #666; }
        .skills { display: flex; flex-wrap: wrap; gap: 5px; font-size: 11px; }
        .skill-tag { background-color: #e6f2ff; color: #0066cc; padding: 2px 8px; border-radius: 3px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="name">John Doe</div>
            <div class="contact">Email: john@example.com | Phone: +1-234-567-8900 | LinkedIn: linkedin.com/in/johndoe</div>
        </div>

        <div class="section">
            <div class="section-title">PROFESSIONAL SUMMARY</div>
            <p style="font-size: 11px; margin: 0;">Experienced frontend engineer with 5+ years building scalable web applications using React, TypeScript, and modern JavaScript. Proven track record of improving application performance and user experience.</p>
        </div>

        <div class="section">
            <div class="section-title">EXPERIENCE</div>
            <div class="job-item">
                <div class="job-title">Senior Frontend Engineer - Tech Company</div>
                <div class="company">Jan 2021 - Present</div>
                <ul style="margin: 5px 0; padding-left: 20px; font-size: 11px;">
                    <li>Led development of customer dashboard using React and Redux</li>
                    <li>Improved application performance by 40% through code optimization</li>
                    <li>Mentored 3 junior developers</li>
                </ul>
            </div>
        </div>

        <div class="section">
            <div class="section-title">TECHNICAL SKILLS</div>
            <div class="skills">
                <div class="skill-tag">React</div>
                <div class="skill-tag">TypeScript</div>
                <div class="skill-tag">JavaScript</div>
                <div class="skill-tag">Node.js</div>
                <div class="skill-tag">CSS/SCSS</div>
                <div class="skill-tag">REST APIs</div>
                <div class="skill-tag">Git</div>
                <div class="skill-tag">Agile</div>
            </div>
        </div>

        <div class="section">
            <div class="section-title">EDUCATION</div>
            <div class="job-item">
                <div class="job-title">Bachelor of Science in Computer Science</div>
                <div class="company">State University - 2019</div>
            </div>
        </div>
    </div>
</body>
</html>
    `

    // For mock, we'll just return a buffer with the HTML
    // In real implementation, this would be converted to PDF using puppeteer
    return Buffer.from(htmlContent)
}

function extractJobTitle(jobDescription) {
    // Simple extraction - look for common job title patterns
    const patterns = [
        /(?:Senior\s+)?(?:Frontend|Full\s*Stack|Backend|QA|DevOps)\s+(?:Engineer|Developer)/i,
        /Software\s+(?:Engineer|Developer)/i,
        /Product\s+Manager/i
    ]

    for (const pattern of patterns) {
        const match = jobDescription.match(pattern)
        if (match) return match[0]
    }

    return "Technical Position"
}

module.exports = { generateInterviewReport, generateResumePdf }
