import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Ideas from: Voice-to-Code Generator',
  description: '[
  {
    "title": "Voice-Activated Code Review Assistant",
    "one_liner": "Transform your code reviews into interactive voice sessions.",
    "why_now": "With remote work becoming the norm, reviewing code asynchronously via voice enhances collaboration.",
    "novel_mechanism": "Utilizes speech recognition to summarize code snippets and recommend changes in real-time.",
    "ai_stack": [
      "GPT-4",
      "Speech Recognition",
      "Natural Language Processing"
    ],
    "edge_use_cases": [
      "Remote team code reviews",
      "Quick feedback sessions",
      "Inclusivity for diverse teams"
    ],
    "blue_ocean": true,
    "execution_72h": {
      "mvp_scope": [
        "Basic voice commands for code comments",
        "Integration with GitHub",
        "Voice feedback generation"
      ],
      "tools": [
        "React",
        "Firebase",
        "Twilio"
      ],
      "data_bootstrap": [
        "publicly available repositories",
        "code review datasets"
      ],
      "risk": [
        "Adoption resistance",
        "Voice recognition accuracy"
      ],
      "mitigation": [
        "User-friendly tutorials",
        "Fallback to text"
      ]
    },
    "go_to_market": {
      "hooks": [
        "Real-time feedback example",
        "Before/after code review transformation"
      ],
      "channels": [
        "GitHub Marketplace",
        "Dev.to",
        "Discord"
      ],
      "pricing": {
        "free": "Basic features",
        "pro": "$10/month for advanced features",
        "business": "$50/month for team plans"
      }
    },
    "moat": [
      "High user engagement",
      "Continuous learning from interactions",
      "Integration with existing workflows"
    ],
    "scores": {
      "novelty": 8,
      "72h_feasibility": 9,
      "revenue_potential": 7,
      "defensibility": 8
    },
    "total_score": 32,
    "reasoning": "Focuses on improving existing workflows rather than just generating code, fostering collaboration."
  },
  {
    "title": "Voice-Powered Debugging Companion",
    "one_liner": "Talk through bugs and let AI suggest solutions.",
    "why_now": "As coding gets more complex, voice interactions can speed up debugging processes.",
    "novel_mechanism": "AI analyzes vocal descriptions of issues to suggest targeted debugging techniques.",
    "ai_stack": [
      "GPT-4",
      "Speech Processing",
      "Machine Learning"
    ],
    "edge_use_cases": [
      "Debugging in IDEs",
      "Teaching programming concepts",
      "Accessibility for disabled developers"
    ],
    "blue_ocean": true,
    "execution_72h": {
      "mvp_scope": [
        "Voice command recognition",
        "Issue documentation",
        "Solution suggestions"
      ],
      "tools": [
        "Node.js",
        "Socket.io",
        "Speech API"
      ],
      "data_bootstrap": [
        "Common programming errors dataset",
        "User-reported bugs"
      ],
      "risk": [
        "Miscommunication in voice commands",
        "Lack of domain specificity"
      ],
      "mitigation": [
        "Improve command set gradually",
        "User feedback integration"
      ]
    },
    "go_to_market": {
      "hooks": [
        "Live debugging demonstration",
        "User testimonials"
      ],
      "channels": [
        "Hacker News",
        "Reddit",
        "YouTube"
      ],
      "pricing": {
        "free": "Basic debugging feedback",
        "pro": "$15/month for additional languages",
        "business": "$75/month for teams"
      }
    },
    "moat": [
      "Unique approach to debugging",
      "Community-driven improvements",
      "Partnerships with coding platforms"
    ],
    "scores": {
      "novelty": 9,
      "72h_feasibility": 8,
      "revenue_potential": 9,
      "defensibility": 7
    },
    "total_score": 33,
    "reasoning": "Focuses on reducing the cognitive load of debugging rather than generic code generation."
  }
]',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={inter.className}>{children}</body>
    </html>
  )
}