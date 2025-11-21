import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import {
  AlertCircle, CheckCircle, GraduationCap, Building2,
  BookOpen, Users
} from 'lucide-react'

export default function Home() {
  const audiences = [
    {
      icon: GraduationCap,
      title: 'For Learners',
      description: 'Make informed decisions about which AI training programs will actually help you develop genuine competencies and advance your career—not just awareness of concepts.'
    },
    {
      icon: Building2,
      title: 'For Employers',
      description: 'Identify trustworthy AI training programs for your workforce. Understand which credentials indicate real competency versus completion of coursework.'
    },
    {
      icon: BookOpen,
      title: 'For Program Developers',
      description: 'Use our assessment framework and improvement roadmap to strengthen your AI training program and build credibility with employers and learners.'
    },
    {
      icon: Users,
      title: 'For Researchers & Policymakers',
      description: 'Access data and insights about the quality landscape of AI professional development to inform policy and standards development.'
    }
  ]

  const dimensions = [
    { title: 'Competency Definition', description: 'Are competencies explicit, measurable, and action-oriented rather than vague learning objectives?' },
    { title: 'Assessment Strategy', description: 'Do assessments measure application and performance, or just knowledge recall?' },
    { title: 'Progression Logic', description: 'Is advancement based on demonstrated mastery or just seat time?' },
    { title: 'External Validation', description: 'How do employers and experts validate that the program produces competent practitioners?' },
    { title: 'Transparency', description: 'Can learners and employers clearly see what competencies have been demonstrated?' },
    { title: 'Learning Support', description: 'Does the program provide ongoing feedback and support for competency development?' },
    { title: 'Continuous Improvement', description: 'Does the program systematically collect and use data to improve quality?' },
    { title: 'AI-Specific Quality', description: 'Are the AI competencies themselves well-designed, current, and comprehensive?' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header */}
        <Card className="shadow-xl">
          <CardContent className="pt-10 pb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-purple-600 mb-4">
              AI Training Program Quality Assessment
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-light">
              Distinguishing genuine competency development from awareness-level training
            </p>
          </CardContent>
        </Card>

        {/* Hero Section */}
        <Card className="shadow-xl">
          <CardContent className="pt-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Challenge We&apos;re Addressing</h2>

            {/* Problem Statement */}
            <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-lg mb-6">
              <div className="flex items-start gap-3 mb-4">
                <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <h3 className="text-xl font-bold text-gray-900">The Problem</h3>
              </div>
              <p className="mb-4 text-gray-700">
                <strong>The AI professional development market is flooded with programs</strong> making bold claims about building AI competency. But there&apos;s a critical gap:
              </p>
              <ul className="space-y-2 ml-6 text-gray-700">
                <li className="list-disc"><strong>Employers can&apos;t distinguish</strong> between certificates that represent genuine competency versus basic awareness</li>
                <li className="list-disc"><strong>Learners waste time and money</strong> on programs that don&apos;t deliver on promises of career transformation</li>
                <li className="list-disc"><strong>Quality programs struggle</strong> to differentiate themselves from superficial alternatives</li>
                <li className="list-disc"><strong>The field lacks standards</strong> for what constitutes competency-based AI education</li>
              </ul>
            </div>

            {/* Solution Statement */}
            <div className="bg-cyan-50 border-l-4 border-cyan-400 p-6 rounded-lg">
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-1" />
                <h3 className="text-xl font-bold text-gray-900">Our Solution</h3>
              </div>
              <p className="mb-4 text-gray-700">
                We&apos;ve developed a <strong>comprehensive assessment framework</strong> based on competency-based education (CBE) principles to evaluate AI training programs. Our assessment distinguishes programs that:
              </p>
              <ul className="space-y-2 ml-6 text-gray-700">
                <li className="list-disc">Require learners to <strong>demonstrate</strong> AI competencies, not just complete modules</li>
                <li className="list-disc">Include <strong>authentic, performance-based assessments</strong> rather than multiple-choice quizzes</li>
                <li className="list-disc">Have <strong>external validation</strong> from employers and industry experts</li>
                <li className="list-disc">Provide <strong>transparent credentials</strong> showing exactly what graduates can do</li>
                <li className="list-disc">Track and publish <strong>outcome data</strong> on graduate success</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Audience Section */}
        <Card className="shadow-xl">
          <CardContent className="pt-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Who This Serves</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {audiences.map((audience, idx) => {
                const Icon = audience.icon
                return (
                  <Card key={idx} className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <CardContent className="pt-8">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold text-purple-600">{audience.title}</h3>
                      </div>
                      <p className="text-gray-700">{audience.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Assessment Framework */}
        <Card className="shadow-xl">
          <CardContent className="pt-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Assessment Framework</h2>
            <p className="text-gray-700 mb-6">
              We evaluate programs across <strong>8 critical dimensions</strong> based on the C-BEN (Competency-Based Education Network) Quality Framework:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {dimensions.map((dimension, idx) => (
                <div key={idx} className="bg-gray-50 p-6 rounded-lg border-l-4 border-purple-600">
                  <h4 className="font-bold text-gray-900 mb-2">{idx + 1}. {dimension.title}</h4>
                  <p className="text-sm text-gray-700">{dimension.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* What We Provide */}
        <Card className="shadow-xl">
          <CardContent className="pt-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">What We Provide</h2>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">4</div>
                <div className="text-gray-600 text-sm">Assessment Tools</div>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">3</div>
                <div className="text-gray-600 text-sm">Improvement Pathways</div>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">6</div>
                <div className="text-gray-600 text-sm">Trust Dimensions</div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-purple-600 mb-3">🔧 Assessment Tools</h3>
                <ul className="space-y-2 ml-6 text-gray-700">
                  <li className="list-disc"><strong>Comprehensive Rubric:</strong> 8-dimension assessment with detailed scoring criteria (1-4 scale)</li>
                  <li className="list-disc"><strong>Rapid Assessment Protocol:</strong> 30-40 minute screening version for quick program evaluation</li>
                  <li className="list-disc"><strong>Full Interview Protocol:</strong> 90-120 minute deep-dive assessment guide with evidence collection</li>
                  <li className="list-disc"><strong>Trust Mechanism Taxonomy:</strong> Classification system for evaluating external validation approaches</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-purple-600 mb-3">📈 Program Improvement Resources</h3>
                <ul className="space-y-2 ml-6 text-gray-700">
                  <li className="list-disc"><strong>Quality Improvement Roadmap:</strong> Detailed guide with 3 pathways (transformation, strengthening, excellence)</li>
                  <li className="list-disc"><strong>Trust Maturity Model:</strong> 5-level framework for building credibility with employers</li>
                  <li className="list-disc"><strong>Action Templates:</strong> 90-day and annual planning tools with specific milestones</li>
                  <li className="list-disc"><strong>Implementation Examples:</strong> Real program case studies showing transformation journeys</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-purple-600 mb-3">🎯 Key Deliverables</h3>
                <ul className="space-y-2 ml-6 text-gray-700">
                  <li className="list-disc">Program quality scores and classifications (High Quality/Moderate/Low Quality/Not CBE)</li>
                  <li className="list-disc">Evidence-based recommendations for consumers and programs</li>
                  <li className="list-disc">Field-wide analysis of quality trends and best practices</li>
                  <li className="list-disc">Public database of assessed programs (with permission)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Our Approach */}
        <Card className="shadow-xl">
          <CardContent className="pt-10 space-y-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Approach</h2>
            <p className="text-gray-700">
              <strong>Evidence-Based & Transparent:</strong> We don&apos;t rely on marketing claims. We request documentation, conduct structured interviews, and verify external validation mechanisms.
            </p>
            <p className="text-gray-700">
              <strong>Based on Established Standards:</strong> Our framework is built on the C-BEN Quality Framework for competency-based education, adapted specifically for AI professional development.
            </p>
            <p className="text-gray-700">
              <strong>Improvement-Focused:</strong> Beyond assessment, we provide detailed improvement pathways for programs at any starting point—from completion-based to exemplary competency-based education.
            </p>
            <p className="text-gray-700">
              <strong>Field Development:</strong> We&apos;re not just evaluating programs; we&apos;re helping establish quality standards for the emerging field of AI professional development.
            </p>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="shadow-2xl bg-gradient-to-br from-purple-600 to-purple-800 text-white">
          <CardContent className="pt-12 pb-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Get Started</h2>
            <p className="text-xl mb-8 opacity-90">
              Whether you&apos;re choosing a program, developing one, or researching the field—our assessment framework can help.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/trust-assessment" className="px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-50 transition-all transform hover:-translate-y-1 hover:shadow-xl">
                Request Program Assessment
              </Link>
              <Link href="/resources" className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all transform hover:-translate-y-1">
                View Assessment Framework
              </Link>
              <Link href="/quality-improvement" className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all transform hover:-translate-y-1">
                Access Improvement Tools
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
