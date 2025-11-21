"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer
} from 'recharts';
import { 
  BookOpen, Users, Award, TrendingUp, FileText, CheckCircle, 
  AlertCircle, Target, Download, ChevronRight, Home 
} from 'lucide-react';

const TrustAssessmentPlatform = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [assessmentData, setAssessmentData] = useState({
    dimensions: {
      employerEngagement: { current: 1, target: 3, evidence: '' },
      standardsAlignment: { current: 1, target: 3, evidence: '' },
      externalEvaluation: { current: 1, target: 3, evidence: '' },
      outcomeTransparency: { current: 1, target: 3, evidence: '' },
      credentialTransparency: { current: 1, target: 3, evidence: '' },
      continuousImprovement: { current: 1, target: 3, evidence: '' }
    },
    programInfo: {
      name: '',
      assessor: '',
      date: new Date().toISOString().split('T')[0]
    }
  });

  const dimensions = [
    {
      id: 'employerEngagement',
      name: 'Employer Engagement',
      icon: Users,
      description: 'Direct involvement of employers in program design and validation'
    },
    {
      id: 'standardsAlignment',
      name: 'Standards Alignment',
      icon: Award,
      description: 'Alignment to professional and occupational frameworks'
    },
    {
      id: 'externalEvaluation',
      name: 'External Evaluation',
      icon: CheckCircle,
      description: 'Independent assessment and quality assurance'
    },
    {
      id: 'outcomeTransparency',
      name: 'Outcome Transparency',
      icon: TrendingUp,
      description: 'Systematic tracking and publishing of graduate outcomes'
    },
    {
      id: 'credentialTransparency',
      name: 'Credential Transparency',
      icon: FileText,
      description: 'Clear visibility of competencies in credentials'
    },
    {
      id: 'continuousImprovement',
      name: 'Continuous Improvement',
      icon: Target,
      description: 'Data-driven program enhancement processes'
    }
  ];

  const maturityLevels = {
    1: { label: 'Initial', color: '#ef4444', trust: 'Low Trust' },
    2: { label: 'Developing', color: '#f59e0b', trust: 'Emerging Trust' },
    3: { label: 'Defined', color: '#eab308', trust: 'Moderate Trust' },
    4: { label: 'Managed', color: '#22c55e', trust: 'High Trust' },
    5: { label: 'Optimizing', color: '#3b82f6', trust: 'Exemplary Trust' }
  };

  const updateDimension = (dimensionId: string, field: string, value: number | string) => {
    setAssessmentData(prev => ({
      ...prev,
      dimensions: {
        ...prev.dimensions,
        [dimensionId]: {
          ...prev.dimensions[dimensionId as keyof typeof prev.dimensions],
          [field]: value
        }
      }
    }));
  };

  const calculateAverages = () => {
    const dims = Object.values(assessmentData.dimensions);
    const currentAvg = dims.reduce((sum, d) => sum + d.current, 0) / dims.length;
    const targetAvg = dims.reduce((sum, d) => sum + d.target, 0) / dims.length;
    return { currentAvg: currentAvg.toFixed(1), targetAvg: targetAvg.toFixed(1) };
  };

  const getTrustProfile = (avg: number) => {
    if (avg < 2) return { level: 'Emerging Program', status: 'Low Trust', color: '#ef4444', recommendations: ['Establish employer advisory board', 'Publish competency framework', 'Begin outcome tracking'] };
    if (avg < 3) return { level: 'Developing Program', status: 'Emerging Trust', color: '#f59e0b', recommendations: ['Formalize employer partnerships', 'Pursue external evaluation', 'Implement systematic outcomes'] };
    if (avg < 4) return { level: 'Established Program', status: 'Moderate Trust', color: '#eab308', recommendations: ['Achieve Level 4 on all dimensions', 'Pursue accreditation', 'Comprehensive outcome tracking'] };
    return { level: 'Exemplary Program', status: 'High Trust', color: '#22c55e', recommendations: ['Maintain excellence', 'Contribute to field standards', 'Publish research'] };
  };

  const { currentAvg, targetAvg } = calculateAverages();
  const currentProfile = getTrustProfile(parseFloat(currentAvg));

  const radarData = dimensions.map(dim => ({
    dimension: dim.name.split(' ')[0],
    current: assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions].current,
    target: assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions].target
  }));

  const barData = dimensions.map(dim => ({
    name: dim.name.split(' ').slice(0, 2).join(' '),
    Current: assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions].current,
    Target: assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions].target
  }));

  const quickWins = [
    { dimension: 'Employer Engagement', action: 'Recruit 5-7 employers for advisory board', time: '6-12 months', cost: '$2-10K', impact: 'Move from Level 2 to Level 3' },
    { dimension: 'Standards Alignment', action: 'Create competency-to-standard crosswalk', time: '3-6 months', cost: '$2-5K', impact: 'Move from Level 2 to Level 3' },
    { dimension: 'Outcome Transparency', action: 'Establish systematic graduate tracking', time: '6-12 months', cost: '$3-10K', impact: 'Move from Level 2 to Level 3' },
    { dimension: 'Credential Transparency', action: 'Publish competency framework on website', time: '3-6 months', cost: '$2-5K', impact: 'Move from Level 2 to Level 3' }
  ];

  const exportData = () => {
    const report = {
      programInfo: assessmentData.programInfo,
      assessment: assessmentData.dimensions,
      averages: { currentAvg, targetAvg },
      profile: currentProfile,
      date: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trust-assessment-${assessmentData.programInfo.name || 'report'}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const HomePage = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-lg">
        <h1 className="text-3xl font-bold mb-2">AI Program Trust Assessment Platform</h1>
        <p className="text-lg opacity-90">Evaluate and improve your program&apos;s external validation mechanisms</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab('assessment')}>
          <CardContent className="pt-6">
            <CheckCircle className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Start Assessment</h3>
            <p className="text-sm text-gray-600">Evaluate your program across 6 trust dimensions</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab('maturity')}>
          <CardContent className="pt-6">
            <TrendingUp className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Maturity Model</h3>
            <p className="text-sm text-gray-600">Understand the 5 levels of trust maturity</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab('tools')}>
          <CardContent className="pt-6">
            <Target className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Improvement Tools</h3>
            <p className="text-sm text-gray-600">Quick wins and action planning templates</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>About This Platform</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>This platform helps AI professional development programs:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Assess</strong> current trust mechanisms across 6 key dimensions</li>
            <li><strong>Benchmark</strong> against maturity levels from Initial (1) to Optimizing (5)</li>
            <li><strong>Plan</strong> strategic improvements with clear timelines and budgets</li>
            <li><strong>Track</strong> progress over time with visual dashboards</li>
            <li><strong>Generate</strong> board-ready reports and presentations</li>
          </ul>
          
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Minimum Credibility Threshold:</strong> Programs should achieve at least Level 3 on Employer Engagement, Level 2-3 on Standards Alignment, and Level 3 on Outcome Transparency.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );

  const AssessmentTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Program Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Program Name</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              value={assessmentData.programInfo.name}
              onChange={(e) => setAssessmentData(prev => ({
                ...prev,
                programInfo: { ...prev.programInfo, name: e.target.value }
              }))}
              placeholder="Enter program name"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Assessor Name</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={assessmentData.programInfo.assessor}
                onChange={(e) => setAssessmentData(prev => ({
                  ...prev,
                  programInfo: { ...prev.programInfo, assessor: e.target.value }
                }))}
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Assessment Date</label>
              <input
                type="date"
                className="w-full p-2 border rounded"
                value={assessmentData.programInfo.date}
                onChange={(e) => setAssessmentData(prev => ({
                  ...prev,
                  programInfo: { ...prev.programInfo, date: e.target.value }
                }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {dimensions.map(dim => {
        const Icon = dim.icon;
        const data = assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions];
        return (
          <Card key={dim.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Icon className="w-5 h-5" />
                {dim.name}
              </CardTitle>
              <p className="text-sm text-gray-600">{dim.description}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Current Maturity Level</label>
                  <select
                    className="w-full p-2 border rounded"
                    value={data.current}
                    onChange={(e) => updateDimension(dim.id, 'current', parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map(level => (
                      <option key={level} value={level}>
                        Level {level}: {maturityLevels[level as keyof typeof maturityLevels].label} - {maturityLevels[level as keyof typeof maturityLevels].trust}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Target Maturity Level</label>
                  <select
                    className="w-full p-2 border rounded"
                    value={data.target}
                    onChange={(e) => updateDimension(dim.id, 'target', parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map(level => (
                      <option key={level} value={level}>
                        Level {level}: {maturityLevels[level as keyof typeof maturityLevels].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Evidence & Notes</label>
                <textarea
                  className="w-full p-2 border rounded"
                  rows={3}
                  value={data.evidence}
                  onChange={(e) => updateDimension(dim.id, 'evidence', e.target.value)}
                  placeholder="Document current evidence, gaps, and notes..."
                />
              </div>
              {data.target > data.current && (
                <Alert>
                  <ChevronRight className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Gap:</strong> Need to advance {data.target - data.current} level(s). 
                    Estimated time: {(data.target - data.current) * 6}-{(data.target - data.current) * 12} months
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        );
      })}

      <div className="flex justify-end gap-4">
        <button
          onClick={() => setActiveTab('dashboard')}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          View Dashboard <ChevronRight className="inline w-4 h-4" />
        </button>
      </div>
    </div>
  );

  const DashboardTab = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-3xl font-bold" style={{ color: currentProfile.color }}>
              {currentAvg}
            </div>
            <div className="text-sm text-gray-600">Current Average</div>
            <div className="text-xs mt-1" style={{ color: currentProfile.color }}>
              {currentProfile.level}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-blue-600">{targetAvg}</div>
            <div className="text-sm text-gray-600">Target Average</div>
            <div className="text-xs mt-1 text-gray-500">
              +{(parseFloat(targetAvg) - parseFloat(currentAvg)).toFixed(1)} gap to close
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-purple-600">
              {Object.values(assessmentData.dimensions).filter(d => d.current >= 3).length}/6
            </div>
            <div className="text-sm text-gray-600">Dimensions at Level 3+</div>
            <div className="text-xs mt-1 text-gray-500">Minimum credibility threshold</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trust Profile Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: currentProfile.color }}></div>
              <span className="font-bold">{currentProfile.level}</span>
              <span className="text-gray-600">- {currentProfile.status}</span>
            </div>
            <div className="text-sm text-gray-600 mb-4">
              Based on your current average maturity level of {currentAvg}
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Priority Recommendations:</h4>
            <ul className="list-disc pl-6 space-y-1">
              {currentProfile.recommendations.map((rec, idx) => (
                <li key={idx} className="text-sm">{rec}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Maturity Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis domain={[0, 5]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Current" fill="#3b82f6" />
                <Bar dataKey="Target" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Trust Dimension Radar</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="dimension" />
                <PolarRadiusAxis domain={[0, 5]} />
                <Radar name="Current" dataKey="current" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Radar name="Target" dataKey="target" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dimension Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dimensions.map(dim => {
              const data = assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions];
              const gap = data.target - data.current;
              const Icon = dim.icon;
              return (
                <div key={dim.id} className="border-b pb-4 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      <span className="font-semibold">{dim.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm">
                        Level {data.current} → {data.target}
                      </span>
                      {gap > 0 && (
                        <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
                          Gap: {gap} level{gap > 1 ? 's' : ''}
                        </span>
                      )}
                      {gap === 0 && data.current >= 3 && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          On Target
                        </span>
                      )}
                    </div>
                  </div>
                  {data.evidence && (
                    <div className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                      {data.evidence}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <button
          onClick={exportData}
          className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Export Report
        </button>
        <button
          onClick={() => setActiveTab('tools')}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create Action Plan <ChevronRight className="inline w-4 h-4" />
        </button>
      </div>
    </div>
  );

  const MaturityModelTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Understanding the 5 Maturity Levels</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(level => (
              <div key={level} className="border-l-4 pl-4 py-2" style={{ borderColor: maturityLevels[level as keyof typeof maturityLevels].color }}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold" style={{ color: maturityLevels[level as keyof typeof maturityLevels].color }}>
                    Level {level}: {maturityLevels[level as keyof typeof maturityLevels].label}
                  </span>
                  <span className="text-sm text-gray-600">- {maturityLevels[level as keyof typeof maturityLevels].trust}</span>
                </div>
                <p className="text-sm text-gray-600">
                  {level === 1 && "Claims-based, no systematic validation. Low trust from employers and learners."}
                  {level === 2 && "Some external input, informal validation. Emerging trust but needs strengthening."}
                  {level === 3 && "Structured validation processes established. Moderate trust - minimum credibility threshold."}
                  {level === 4 && "Systematic, multi-layered validation with data. High trust - strong external validation."}
                  {level === 5 && "Continuous improvement, field leadership. Exemplary trust - gold standard program."}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {dimensions.map(dim => {
        const Icon = dim.icon;
        return (
          <Card key={dim.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Icon className="w-5 h-5" />
                {dim.name} - Maturity Progression
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="border-l-4 border-red-500 pl-4 py-2">
                  <div className="font-semibold text-sm">Level 1: Initial</div>
                  <div className="text-sm text-gray-600">
                    {dim.id === 'employerEngagement' && "No formal employer involvement. Generic 'industry-aligned' claims."}
                    {dim.id === 'standardsAlignment' && "No reference to external standards. Self-defined competencies only."}
                    {dim.id === 'externalEvaluation' && "No external evaluation. Quality assurance entirely internal."}
                    {dim.id === 'outcomeTransparency' && "No systematic outcome tracking. Anecdotal evidence only."}
                    {dim.id === 'credentialTransparency' && "Generic certificate. No competency information visible."}
                    {dim.id === 'continuousImprovement' && "Static program. No systematic data collection or review."}
                  </div>
                </div>

                <div className="border-l-4 border-orange-500 pl-4 py-2">
                  <div className="font-semibold text-sm">Level 2: Developing</div>
                  <div className="text-sm text-gray-600">
                    {dim.id === 'employerEngagement' && "Occasional employer consultation. Informal feedback collected."}
                    {dim.id === 'standardsAlignment' && "Awareness of standards. Informal alignment claimed."}
                    {dim.id === 'externalEvaluation' && "Occasional peer review. No systematic process."}
                    {dim.id === 'outcomeTransparency' && "Informal tracking. Self-reported data not verified."}
                    {dim.id === 'credentialTransparency' && "Certificate lists courses. Basic program description available."}
                    {dim.id === 'continuousImprovement' && "Occasional reviews. Some learner feedback collected."}
                  </div>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4 py-2">
                  <div className="font-semibold text-sm">Level 3: Defined (Minimum Credibility)</div>
                  <div className="text-sm text-gray-600">
                    {dim.id === 'employerEngagement' && "Formal advisory board (5+ employers). Regular meetings 2x/year."}
                    {dim.id === 'standardsAlignment' && "Aligned to 2+ recognized standards. Documented crosswalk created."}
                    {dim.id === 'externalEvaluation' && "External evaluation against quality framework. Documented findings."}
                    {dim.id === 'outcomeTransparency' && "Systematic tracking. Graduate surveys with good response rates. Data published."}
                    {dim.id === 'credentialTransparency' && "Competency framework public. Credentials list specific competencies."}
                    {dim.id === 'continuousImprovement' && "Annual review process. Key metrics tracked systematically."}
                  </div>
                </div>

                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <div className="font-semibold text-sm">Level 4: Managed (High Trust)</div>
                  <div className="text-sm text-gray-600">
                    {dim.id === 'employerEngagement' && "Employers co-design competencies and assess student work. Hiring partnerships."}
                    {dim.id === 'standardsAlignment' && "Association endorsement. Prepares for certifications. Multiple frameworks aligned."}
                    {dim.id === 'externalEvaluation' && "Program accreditation OR regular external review cycle. Independent efficacy study."}
                    {dim.id === 'outcomeTransparency' && "Longitudinal tracking. Competency-specific employer feedback. Benchmarked data."}
                    {dim.id === 'credentialTransparency' && "Digital badges with metadata. Learner portfolios. Performance levels documented."}
                    {dim.id === 'continuousImprovement' && "Real-time learning analytics. Quarterly improvement cycles. A/B testing."}
                  </div>
                </div>

                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="font-semibold text-sm">Level 5: Optimizing (Exemplary)</div>
                  <div className="text-sm text-gray-600">
                    {dim.id === 'employerEngagement' && "Employer consortium governance. Published research on graduate performance."}
                    {dim.id === 'standardsAlignment' && "Contributes to field standards. Published research on alignment effectiveness."}
                    {dim.id === 'externalEvaluation' && "Multiple research studies validate effectiveness. National recognition as exemplar."}
                    {dim.id === 'outcomeTransparency' && "Published research studies. Comparative effectiveness data. ROI analysis."}
                    {dim.id === 'credentialTransparency' && "Innovative credentialing. Real-time employer dashboards. Field leadership."}
                    {dim.id === 'continuousImprovement' && "Continuous innovation. Research-informed. Predictive analytics. Field leader."}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  const ToolsTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Quick Wins: High-Impact, Lower-Cost Improvements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {quickWins.map((win, idx) => (
              <div key={idx} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-semibold text-lg">{win.dimension}</div>
                    <div className="text-sm text-gray-600">{win.action}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-green-600">{win.cost}</div>
                    <div className="text-xs text-gray-600">{win.time}</div>
                  </div>
                </div>
                <div className="text-sm bg-blue-50 text-blue-800 px-3 py-1 rounded inline-block">
                  {win.impact}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>12-Month Action Plan Template</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {['Q1 (Months 1-3)', 'Q2 (Months 4-6)', 'Q3 (Months 7-9)', 'Q4 (Months 10-12)'].map((quarter, idx) => (
              <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="font-bold mb-3">{quarter}</div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Priority Dimension</label>
                    <select className="w-full p-2 border rounded text-sm">
                      <option>Select dimension...</option>
                      {dimensions.map(dim => (
                        <option key={dim.id} value={dim.id}>{dim.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Key Actions</label>
                    <textarea className="w-full p-2 border rounded text-sm" rows={3} placeholder="1. Action item...\n2. Action item...\n3. Action item..." />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-medium mb-1">Budget</label>
                      <input type="text" className="w-full p-2 border rounded text-sm" placeholder="$5,000" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Staff Hours</label>
                      <input type="text" className="w-full p-2 border rounded text-sm" placeholder="40 hrs" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Target Level</label>
                      <select className="w-full p-2 border rounded text-sm">
                        <option>2 → 3</option>
                        <option>3 → 4</option>
                        <option>4 → 5</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Budget Planning by Maturity Level</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <div className="font-semibold mb-2">Level 1 → Level 3 (Foundation Building)</div>
              <div className="text-sm text-gray-600 mb-2">Estimated Investment: $15,000 - $50,000</div>
              <ul className="text-sm space-y-1 list-disc pl-5">
                <li>Advisory board establishment: $2-10K</li>
                <li>Standards alignment mapping: $2-5K</li>
                <li>Outcome tracking system: $3-10K</li>
                <li>Website/credential updates: $2-5K</li>
                <li>External review/consultation: $5-15K</li>
              </ul>
              <div className="text-xs text-gray-500 mt-2">Timeline: 12-18 months</div>
            </div>

            <div className="border rounded-lg p-4">
              <div className="font-semibold mb-2">Level 3 → Level 4 (Excellence Building)</div>
              <div className="text-sm text-gray-600 mb-2">Estimated Investment: $25,000 - $75,000</div>
              <ul className="text-sm space-y-1 list-disc pl-5">
                <li>Employer assessment participation: $5-15K</li>
                <li>External evaluation/accreditation: $10-30K</li>
                <li>Digital credential platform: $5-15K</li>
                <li>Learning analytics tools: $5-15K</li>
                <li>Research studies: $10-20K</li>
              </ul>
              <div className="text-xs text-gray-500 mt-2">Timeline: 12-24 months</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resources & Support</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Key Organizations</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <BookOpen className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>C-BEN (Competency-Based Education Network):</strong> cbenetwork.org - Quality Framework and consulting
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <BookOpen className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Quality Matters:</strong> qualitymatters.org - Online course quality certification
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <BookOpen className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>NILOA:</strong> learningoutcomesassessment.org - Learning outcomes assessment resources
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Professional Standards</h4>
              <ul className="space-y-2 text-sm">
                <li>• <strong>IEEE:</strong> standards.ieee.org - AI and ethics standards</li>
                <li>• <strong>ACM:</strong> acm.org - Computing curricula and AI competencies</li>
                <li>• <strong>O*NET:</strong> onetonline.org - Occupational competency frameworks</li>
                <li>• <strong>NIST AI RMF:</strong> AI Risk Management Framework</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Funding Opportunities</h4>
              <ul className="space-y-2 text-sm">
                <li>• <strong>Lumina Foundation:</strong> Workforce and CBE initiatives</li>
                <li>• <strong>NSF ATE:</strong> Advanced Technological Education programs</li>
                <li>• <strong>DOL Grants:</strong> Workforce development funding</li>
                <li>• <strong>Employer Partnerships:</strong> Co-investment in program development</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const ReferencesTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Complete Assessment Framework Documentation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <FileText className="h-4 w-4" />
            <AlertDescription>
              This platform is based on comprehensive research and frameworks for assessing AI professional development quality.
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Core Assessment Documents</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-green-600 flex-shrink-0" />
                  <div>
                    <strong>AI Training Program Assessment Rubric:</strong> 8-dimension framework for evaluating competency-based quality
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-green-600 flex-shrink-0" />
                  <div>
                    <strong>Rapid Assessment Protocol:</strong> 30-40 minute screening interview guide with scoring system
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-green-600 flex-shrink-0" />
                  <div>
                    <strong>Full Interview Protocol:</strong> 90-120 minute comprehensive evidence-gathering guide
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-green-600 flex-shrink-0" />
                  <div>
                    <strong>Trust Mechanism Taxonomy:</strong> Classification of 25+ validation approaches with strength ratings
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Improvement Resources</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Target className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" />
                  <div>
                    <strong>Quality Improvement Roadmap:</strong> Step-by-step guidance for programs at different starting points (Pathways A, B, C)
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" />
                  <div>
                    <strong>Action Planning Templates:</strong> 90-day, quarterly, and annual improvement planning worksheets
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" />
                  <div>
                    <strong>Competency Framework Template:</strong> Structure for developing and documenting program competencies
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" />
                  <div>
                    <strong>Assessment Blueprint Template:</strong> Mapping competencies to authentic assessments
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Foundation Frameworks</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Award className="w-4 h-4 mt-0.5 text-purple-600 flex-shrink-0" />
                  <div>
                    <strong>C-BEN Quality Framework:</strong> Competency-Based Education Network standards for program quality
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="w-4 h-4 mt-0.5 text-purple-600 flex-shrink-0" />
                  <div>
                    <strong>NILOA Assessment Framework:</strong> Learning outcomes assessment principles and practices
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="w-4 h-4 mt-0.5 text-purple-600 flex-shrink-0" />
                  <div>
                    <strong>Quality Matters Standards:</strong> Online and blended learning quality assurance
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Key Quality Dimensions Explained</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {dimensions.map(dim => {
            const Icon = dim.icon;
            return (
              <div key={dim.id} className="border-b pb-4 last:border-b-0">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-5 h-5 text-blue-600" />
                  <h4 className="font-semibold">{dim.name}</h4>
                </div>
                <p className="text-sm text-gray-600 mb-2">{dim.description}</p>
                <div className="text-sm">
                  <strong>Why it matters:</strong>{' '}
                  {dim.id === 'employerEngagement' && "Employer involvement validates that competencies align with workforce needs and that graduates are truly job-ready."}
                  {dim.id === 'standardsAlignment' && "Alignment to professional standards provides external reference points and ensures comprehensive, current competencies."}
                  {dim.id === 'externalEvaluation' && "Independent evaluation demonstrates commitment to quality and provides unbiased assessment of program effectiveness."}
                  {dim.id === 'outcomeTransparency' && "Outcome data shows real-world impact and holds programs accountable for results, not just enrollment."}
                  {dim.id === 'credentialTransparency' && "Transparent credentials allow employers to make informed hiring decisions based on specific competencies, not just course names."}
                  {dim.id === 'continuousImprovement' && "Systematic improvement ensures programs remain current, effective, and responsive to learner and employer needs."}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Glossary of Key Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div>
              <strong>Competency-Based Education (CBE):</strong> Educational approach where advancement is based on demonstrated mastery of skills, not seat time.
            </div>
            <div>
              <strong>Authentic Assessment:</strong> Performance-based evaluation that mirrors real-world application of competencies.
            </div>
            <div>
              <strong>Trust Mechanism:</strong> Any process, partnership, or validation that provides external evidence of program quality.
            </div>
            <div>
              <strong>Maturity Level:</strong> Stage of development in implementing systematic quality processes, from Initial (1) to Optimizing (5).
            </div>
            <div>
              <strong>Advisory Board:</strong> Group of employer representatives who provide guidance and validation for program design.
            </div>
            <div>
              <strong>Standards Alignment:</strong> Mapping program competencies to recognized professional, occupational, or academic frameworks.
            </div>
            <div>
              <strong>Outcome Transparency:</strong> Public sharing of data about graduate employment, performance, and satisfaction.
            </div>
            <div>
              <strong>External Validation:</strong> Quality assurance provided by parties independent of the program (employers, accreditors, researchers).
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Board Presentation Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <h4 className="font-semibold mb-2">Using This Platform with Your Board</h4>
            <ol className="list-decimal pl-5 space-y-2 text-sm">
              <li>Complete the self-assessment thoroughly, documenting evidence for each dimension</li>
              <li>Export the dashboard data and create a presentation highlighting current state and gaps</li>
              <li>Focus on the &quot;Trust Profile&quot; - explain what your current maturity level means for credibility</li>
              <li>Present the 12-month action plan with specific budget requests tied to maturity level advancement</li>
              <li>Emphasize quick wins that can show progress within 3-6 months</li>
              <li>Frame improvements in terms of competitive advantage and market positioning</li>
              <li>Show how trust mechanisms directly impact enrollment, completion, and employer partnerships</li>
            </ol>
          </div>

          <Alert className="bg-blue-50 border-blue-200">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-900">
              <strong>Key Message for Board:</strong> Moving from Level 2 to Level 3 across all dimensions establishes minimum credibility. Investment in trust mechanisms is investment in program sustainability and reputation.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6 mb-6">
            <TabsTrigger value="home" className="flex items-center gap-1">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger value="assessment" className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Assessment</span>
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="maturity" className="flex items-center gap-1">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Maturity</span>
            </TabsTrigger>
            <TabsTrigger value="tools" className="flex items-center gap-1">
              <Award className="w-4 h-4" />
              <span className="hidden sm:inline">Tools</span>
            </TabsTrigger>
            <TabsTrigger value="references" className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">References</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home">
            <HomePage />
          </TabsContent>

          <TabsContent value="assessment">
            <AssessmentTab />
          </TabsContent>

          <TabsContent value="dashboard">
            <DashboardTab />
          </TabsContent>

          <TabsContent value="maturity">
            <MaturityModelTab />
          </TabsContent>

          <TabsContent value="tools">
            <ToolsTab />
          </TabsContent>

          <TabsContent value="references">
            <ReferencesTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TrustAssessmentPlatform;