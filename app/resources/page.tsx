"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  BookOpen, FileText, Download, ExternalLink,
  Award, TrendingUp, Target, CheckCircle, FileCheck
} from 'lucide-react'

const resources = [
  {
    title: "Trust Mechanism Maturity Model",
    description: "Comprehensive 5-level maturity model for assessing external validation and trust mechanisms across 6 dimensions",
    category: "Assessment Framework",
    icon: Award,
    color: "purple",
    files: [
      {
        name: "Trust Maturity Model (Text)",
        type: "txt",
        size: "38 KB",
        path: "/docs/trust_maturity_model.txt"
      },
      {
        name: "Trust Mechanism Maturity Model",
        type: "docx",
        size: "40 KB",
        path: "/docs/Trust Mechanism Maturity Model for AI Professional Development Programs.docx"
      },
      {
        name: "Trust Mechanism Taxonomy",
        type: "docx",
        size: "58 KB",
        path: "/docs/Trust Mechanism Taxonomy for AI Professional Development Programs.docx"
      }
    ],
    features: [
      "6 trust dimensions evaluated",
      "5 maturity levels (Initial → Optimizing)",
      "Trust mechanism classification taxonomy",
      "Self-assessment tools included",
      "Action planning templates"
    ]
  },
  {
    title: "AI Training Program Assessment Rubric",
    description: "8-dimension framework for evaluating competency-based quality in AI professional development programs",
    category: "Assessment Framework",
    icon: CheckCircle,
    color: "blue",
    files: [
      {
        name: "Assessment Rubric",
        type: "docx",
        size: "31 KB",
        path: "/docs/AI Training Program Assessment Rubric.docx"
      }
    ],
    features: [
      "8 quality dimensions",
      "Detailed scoring criteria",
      "Evidence requirements",
      "Benchmark standards"
    ]
  },
  {
    title: "Rapid Assessment Protocol",
    description: "30-40 minute screening interview guide with scoring system for quick program evaluation",
    category: "Assessment Tools",
    icon: Target,
    color: "green",
    files: [
      {
        name: "Rapid Assessment Protocol",
        type: "docx",
        size: "35 KB",
        path: "/docs/Rapid AI Training Program Assessment Protocol.docx"
      }
    ],
    features: [
      "30-40 minute duration",
      "Structured interview questions",
      "Scoring system included",
      "Red flag identification"
    ]
  },
  {
    title: "Full Interview Protocol",
    description: "90-120 minute comprehensive evidence-gathering guide for in-depth program assessment",
    category: "Assessment Tools",
    icon: FileCheck,
    color: "indigo",
    files: [
      {
        name: "Full Interview Protocol",
        type: "docx",
        size: "42 KB",
        path: "/docs/AI Training Program Assessment Interview Protocol.docx"
      }
    ],
    features: [
      "90-120 minute comprehensive review",
      "Detailed evidence collection",
      "Follow-up question framework",
      "Documentation requirements"
    ]
  },
  {
    title: "Quality Improvement Roadmap",
    description: "Step-by-step guidance for programs at different starting points with three customized pathways (A, B, C)",
    category: "Implementation Guides",
    icon: TrendingUp,
    color: "orange",
    files: [
      {
        name: "Quality Improvement Roadmap",
        type: "docx",
        size: "62 KB",
        path: "/docs/AI Program Quality Improvement Roadmap.docx"
      }
    ],
    features: [
      "3 customized pathways",
      "90-day action plans",
      "Quarterly planning templates",
      "Budget and timeline guidance"
    ]
  },
  {
    title: "C-BEN Quality Framework",
    description: "Official Competency-Based Education Network Quality Framework for CBE Programs - foundational reference document",
    category: "Reference Standards",
    icon: BookOpen,
    color: "red",
    files: [
      {
        name: "C-BEN Quality Framework",
        type: "pdf",
        size: "298 KB",
        path: "/docs/CBEN-22-005-Quality-Framework-for-CBE-Programs-A-User_s-Guide.pdf"
      }
    ],
    features: [
      "Industry standard framework",
      "Quality assurance principles",
      "Implementation guidance",
      "Best practices from field leaders"
    ]
  }
]


export default function ResourcesPage() {
  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; hover: string }> = {
      purple: { bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-200", hover: "hover:border-purple-400" },
      blue: { bg: "bg-blue-100", text: "text-blue-600", border: "border-blue-200", hover: "hover:border-blue-400" },
      green: { bg: "bg-green-100", text: "text-green-600", border: "border-green-200", hover: "hover:border-green-400" },
      indigo: { bg: "bg-indigo-100", text: "text-indigo-600", border: "border-indigo-200", hover: "hover:border-indigo-400" },
      orange: { bg: "bg-orange-100", text: "text-orange-600", border: "border-orange-200", hover: "hover:border-orange-400" },
      red: { bg: "bg-red-100", text: "text-red-600", border: "border-red-200", hover: "hover:border-red-400" }
    }
    return colors[color] || colors.blue
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resource Library</h1>
          <p className="text-gray-600">
            Comprehensive documentation and tools for AI CBE program assessment and improvement
          </p>
        </div>

        {/* Info Alert */}
        <Alert className="mb-8 border-blue-200 bg-blue-50">
          <BookOpen className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-900">
            <strong>All resources based on C-BEN Quality Framework:</strong> These materials align with
            Competency-Based Education Network standards for program quality and effectiveness.
          </AlertDescription>
        </Alert>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {resources.map((resource, idx) => {
            const Icon = resource.icon
            const colors = getColorClasses(resource.color)

            return (
              <Card key={idx} className={`border-2 ${colors.border} ${colors.hover} transition-all duration-300 hover:shadow-lg`}>
                <CardHeader className={`${colors.bg} border-b ${colors.border}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center flex-shrink-0 ring-2 ring-white`}>
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{resource.title}</CardTitle>
                      <span className={`text-xs ${colors.text} font-semibold`}>
                        {resource.category}
                      </span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-4">
                  <p className="text-sm text-gray-700 mb-4">
                    {resource.description}
                  </p>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-gray-900 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {resource.features.map((feature, fIdx) => (
                        <li key={fIdx} className="text-xs text-gray-600 flex items-start gap-2">
                          <span className={`${colors.text} mt-0.5`}>•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Files */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-gray-900 mb-2">Available Files:</h4>
                    {resource.files.map((file, fIdx) => (
                      <a
                        key={fIdx}
                        href={file.path}
                        download
                        className={`flex items-center justify-between p-3 rounded-lg border ${colors.border} ${colors.hover} transition-all group`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 ${colors.bg} rounded flex items-center justify-center`}>
                            <FileText className={`w-4 h-4 ${colors.text}`} />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 group-hover:text-gray-700">
                              {file.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {file.type.toUpperCase()} • {file.size}
                            </p>
                          </div>
                        </div>
                        <Download className={`w-4 h-4 ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`} />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Resources Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>External Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <ExternalLink className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm mb-1">C-BEN (Competency-Based Education Network)</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Official quality framework resources and consulting services
                  </p>
                  <a
                    href="https://www.cbenetwork.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    cbenetwork.org →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ExternalLink className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm mb-1">Quality Matters</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Online course quality certification and rubrics
                  </p>
                  <a
                    href="https://www.qualitymatters.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    qualitymatters.org →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ExternalLink className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm mb-1">NILOA</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    National Institute for Learning Outcomes Assessment resources
                  </p>
                  <a
                    href="https://www.learningoutcomesassessment.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    learningoutcomesassessment.org →
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
