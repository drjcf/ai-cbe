"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Cell
} from 'recharts';
import {
  BookOpen, Users, Award, TrendingUp, FileText, CheckCircle,
  AlertCircle, Target, Download, ChevronRight, Home, Building2,
  GraduationCap, Globe, Shield, Lightbulb, BarChart3
} from 'lucide-react';

const TrustMechanismsPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [assessmentData, setAssessmentData] = useState({
    dimensions: {
      employerEngagement: { current: 1, target: 3, evidence: '', mechanisms: [] as string[] },
      standardsAlignment: { current: 1, target: 3, evidence: '', mechanisms: [] as string[] },
      externalEvaluation: { current: 1, target: 3, evidence: '', mechanisms: [] as string[] },
      outcomeTransparency: { current: 1, target: 3, evidence: '', mechanisms: [] as string[] },
      credentialTransparency: { current: 1, target: 3, evidence: '', mechanisms: [] as string[] },
      continuousImprovement: { current: 1, target: 3, evidence: '', mechanisms: [] as string[] }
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
      description: 'Direct involvement of employers in program design and validation',
      color: '#3b82f6'
    },
    {
      id: 'standardsAlignment',
      name: 'Standards Alignment',
      icon: Award,
      description: 'Alignment to professional and occupational frameworks',
      color: '#8b5cf6'
    },
    {
      id: 'externalEvaluation',
      name: 'External Evaluation',
      icon: CheckCircle,
      description: 'Independent assessment and quality assurance',
      color: '#06b6d4'
    },
    {
      id: 'outcomeTransparency',
      name: 'Outcome Transparency',
      icon: TrendingUp,
      description: 'Systematic tracking and publishing of graduate outcomes',
      color: '#10b981'
    },
    {
      id: 'credentialTransparency',
      name: 'Credential Transparency',
      icon: FileText,
      description: 'Clear visibility of competencies in credentials',
      color: '#f59e0b'
    },
    {
      id: 'continuousImprovement',
      name: 'Continuous Improvement',
      icon: Target,
      description: 'Data-driven program enhancement processes',
      color: '#ef4444'
    }
  ];

  const maturityLevels = {
    1: {
      label: 'Level 1: Initial',
      color: '#ef4444',
      trust: 'Low Trust',
      description: 'Ad hoc processes, limited external validation'
    },
    2: {
      label: 'Level 2: Developing',
      color: '#f59e0b',
      trust: 'Emerging Trust',
      description: 'Some structured processes, basic external engagement'
    },
    3: {
      label: 'Level 3: Defined',
      color: '#eab308',
      trust: 'Moderate Trust',
      description: 'Documented processes, regular external validation'
    },
    4: {
      label: 'Level 4: Managed',
      color: '#22c55e',
      trust: 'High Trust',
      description: 'Systematic validation, strong external partnerships'
    },
    5: {
      label: 'Level 5: Optimizing',
      color: '#3b82f6',
      trust: 'Exemplary Trust',
      description: 'Continuous innovation, industry-leading validation'
    }
  };

  // Trust Mechanism Taxonomy Categories
  const taxonomyCategories = [
    {
      id: 'formal-validation',
      name: 'Formal Validation Mechanisms',
      icon: Shield,
      color: '#3b82f6',
      description: 'Official certifications, accreditations, and regulatory approvals',
      mechanisms: [
        { name: 'Accreditation', level: 'High', description: 'Regional or national accreditation body recognition' },
        { name: 'Programmatic Accreditation', level: 'High', description: 'Specialized professional accreditation' },
        { name: 'State Licensure', level: 'High', description: 'Government regulatory approval' },
        { name: 'Industry Certification', level: 'Medium-High', description: 'Professional certification body endorsement' },
        { name: 'Quality Assurance Review', level: 'Medium', description: 'External quality framework compliance' }
      ]
    },
    {
      id: 'employer-driven',
      name: 'Employer-Driven Mechanisms',
      icon: Building2,
      color: '#8b5cf6',
      description: 'Direct employer involvement and validation',
      mechanisms: [
        { name: 'Employer Advisory Board', level: 'High', description: 'Regular employer council guiding program' },
        { name: 'Industry Partnership', level: 'High', description: 'Formal partnerships with hiring organizations' },
        { name: 'Workplace Integration', level: 'Medium-High', description: 'Work-based learning and apprenticeships' },
        { name: 'Employer Co-Design', level: 'High', description: 'Employers co-create competency frameworks' },
        { name: 'Hiring Commitments', level: 'Medium-High', description: 'Employers commit to hiring graduates' }
      ]
    },
    {
      id: 'standards-based',
      name: 'Standards-Based Mechanisms',
      icon: Award,
      color: '#06b6d4',
      description: 'Alignment to established professional and occupational standards',
      mechanisms: [
        { name: 'NICE Framework Alignment', level: 'High', description: 'NIST cybersecurity workforce framework' },
        { name: 'O*NET Alignment', level: 'Medium', description: 'US Department of Labor occupational standards' },
        { name: 'Professional Body Standards', level: 'High', description: 'Industry association competency frameworks' },
        { name: 'International Standards', level: 'High', description: 'ISO, IEEE, or other global standards' },
        { name: 'Skill Framework Mapping', level: 'Medium', description: 'Mapping to recognized skill taxonomies' }
      ]
    },
    {
      id: 'outcome-evidence',
      name: 'Outcome Evidence Mechanisms',
      icon: TrendingUp,
      color: '#10b981',
      description: 'Systematic tracking and publication of graduate outcomes',
      mechanisms: [
        { name: 'Employment Rate Reporting', level: 'Medium-High', description: 'Published graduate employment statistics' },
        { name: 'Salary Data Transparency', level: 'Medium-High', description: 'Reported graduate salary outcomes' },
        { name: 'Employer Satisfaction Surveys', level: 'Medium', description: 'Employer feedback on graduate readiness' },
        { name: 'Graduate Performance Tracking', level: 'High', description: 'Systematic graduate workplace success data' },
        { name: 'Longitudinal Outcomes Study', level: 'High', description: 'Multi-year graduate career tracking' }
      ]
    },
    {
      id: 'credential-transparency',
      name: 'Credential Transparency Mechanisms',
      icon: FileText,
      color: '#f59e0b',
      description: 'Clear communication of competencies and achievements',
      mechanisms: [
        { name: 'Competency-Based Transcripts', level: 'High', description: 'Detailed competency documentation' },
        { name: 'Digital Credentials', level: 'Medium-High', description: 'Verifiable digital badges or certificates' },
        { name: 'Portfolio Evidence', level: 'Medium', description: 'Comprehensive work samples and artifacts' },
        { name: 'Skill-Level Reporting', level: 'High', description: 'Explicit skill mastery level communication' },
        { name: 'Employer-Readable Credentials', level: 'High', description: 'Credentials designed for employer understanding' }
      ]
    },
    {
      id: 'external-evaluation',
      name: 'External Evaluation Mechanisms',
      icon: CheckCircle,
      color: '#ec4899',
      description: 'Independent assessment and validation of competencies',
      mechanisms: [
        { name: 'Third-Party Assessment', level: 'High', description: 'Independent competency evaluation' },
        { name: 'Industry Certification Exams', level: 'High', description: 'External professional certification' },
        { name: 'Capstone Project Review', level: 'Medium-High', description: 'External expert review of culminating work' },
        { name: 'Portfolio Assessment', level: 'Medium', description: 'Independent review of work samples' },
        { name: 'Performance-Based Testing', level: 'High', description: 'External evaluation of applied skills' }
      ]
    },
    {
      id: 'continuous-improvement',
      name: 'Continuous Improvement Mechanisms',
      icon: Lightbulb,
      color: '#ef4444',
      description: 'Data-driven program enhancement and quality assurance',
      mechanisms: [
        { name: 'Systematic Program Review', level: 'Medium-High', description: 'Regular comprehensive program evaluation' },
        { name: 'Employer Feedback Integration', level: 'High', description: 'Systematic employer input into improvements' },
        { name: 'Graduate Feedback Loop', level: 'Medium', description: 'Alumni survey and feedback integration' },
        { name: 'Assessment Data Analysis', level: 'Medium-High', description: 'Data-driven competency refinement' },
        { name: 'Benchmarking Studies', level: 'Medium', description: 'Comparison to peer programs and industry standards' }
      ]
    }
  ];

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

  const toggleMechanism = (dimensionId: string, mechanismName: string) => {
    setAssessmentData(prev => {
      const dimData = prev.dimensions[dimensionId as keyof typeof prev.dimensions];
      const mechanisms = dimData.mechanisms || [];
      const newMechanisms = mechanisms.includes(mechanismName)
        ? mechanisms.filter(m => m !== mechanismName)
        : [...mechanisms, mechanismName];

      return {
        ...prev,
        dimensions: {
          ...prev.dimensions,
          [dimensionId]: {
            ...dimData,
            mechanisms: newMechanisms
          }
        }
      };
    });
  };

  const calculateAverages = () => {
    const dims = Object.values(assessmentData.dimensions);
    const currentAvg = dims.reduce((sum, d) => sum + d.current, 0) / dims.length;
    const targetAvg = dims.reduce((sum, d) => sum + d.target, 0) / dims.length;
    return {
      currentAvg: parseFloat(currentAvg.toFixed(1)),
      targetAvg: parseFloat(targetAvg.toFixed(1))
    };
  };

  const getTrustProfile = (avg: number) => {
    if (avg < 2) return {
      level: 'Emerging Program',
      status: 'Low Trust',
      color: '#ef4444',
      description: 'Limited external validation mechanisms in place'
    };
    if (avg < 3) return {
      level: 'Developing Program',
      status: 'Emerging Trust',
      color: '#f59e0b',
      description: 'Building external validation, some mechanisms active'
    };
    if (avg < 4) return {
      level: 'Established Program',
      status: 'Moderate Trust',
      color: '#eab308',
      description: 'Multiple validation mechanisms, regular external engagement'
    };
    if (avg < 4.5) return {
      level: 'High-Quality Program',
      status: 'High Trust',
      color: '#22c55e',
      description: 'Comprehensive validation, strong employer partnerships'
    };
    return {
      level: 'Exemplary Program',
      status: 'Exemplary Trust',
      color: '#3b82f6',
      description: 'Industry-leading validation, continuous innovation'
    };
  };

  const exportData = () => {
    const data = {
      assessment: assessmentData,
      averages: calculateAverages(),
      profile: getTrustProfile(calculateAverages().currentAvg),
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trust-mechanisms-assessment-${assessmentData.programInfo.date}.json`;
    a.click();
  };

  const { currentAvg, targetAvg } = calculateAverages();
  const currentProfile = getTrustProfile(currentAvg);
  const targetProfile = getTrustProfile(targetAvg);

  // Overview Tab Content
  const OverviewTab = () => (
    <div className="space-y-6">
      <Alert className="border-blue-200 bg-blue-50">
        <BookOpen className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-900">
          <strong>Integrated Framework:</strong> This platform combines the Trust Mechanism Maturity Model
          (5-level framework across 6 dimensions) with a comprehensive Trust Mechanism Taxonomy
          (classification of 40+ validation mechanisms across 7 categories).
        </AlertDescription>
      </Alert>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              Trust Mechanism Maturity Model
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-700">
              A 5-level maturity framework assessing external validation strength across 6 trust dimensions:
            </p>
            <div className="space-y-2">
              {dimensions.map(dim => {
                const Icon = dim.icon;
                return (
                  <div key={dim.id} className="flex items-start gap-2 text-sm">
                    <Icon className="w-4 h-4 mt-0.5" style={{ color: dim.color }} />
                    <div>
                      <div className="font-medium">{dim.name}</div>
                      <div className="text-xs text-gray-600">{dim.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="pt-4 border-t">
              <h4 className="font-semibold text-sm mb-2">Maturity Levels:</h4>
              <div className="space-y-1">
                {Object.values(maturityLevels).map((level, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: level.color }}></div>
                    <span className="font-medium">{level.label}</span>
                    <span className="text-gray-600">- {level.trust}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              Trust Mechanism Taxonomy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-700">
              A classification system organizing 40+ validation mechanisms into 7 strategic categories:
            </p>
            <div className="space-y-2">
              {taxonomyCategories.map(cat => {
                const Icon = cat.icon;
                return (
                  <div key={cat.id} className="flex items-start gap-2 text-sm">
                    <Icon className="w-4 h-4 mt-0.5" style={{ color: cat.color }} />
                    <div>
                      <div className="font-medium">{cat.name}</div>
                      <div className="text-xs text-gray-600">
                        {cat.mechanisms.length} mechanisms - {cat.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="pt-4 border-t">
              <h4 className="font-semibold text-sm mb-2">Trust Levels:</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span><strong>High:</strong> Strong, systematic validation</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span><strong>Medium-High:</strong> Regular, structured validation</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span><strong>Medium:</strong> Basic validation in place</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>How to Use This Platform</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold text-blue-600">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">1</div>
                <span>Assess Maturity</span>
              </div>
              <p className="text-sm text-gray-600 ml-10">
                Rate your program&apos;s current and target maturity level across 6 trust dimensions
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold text-purple-600">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">2</div>
                <span>Select Mechanisms</span>
              </div>
              <p className="text-sm text-gray-600 ml-10">
                Choose from 40+ trust mechanisms across 7 categories to strengthen your program
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold text-green-600">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">3</div>
                <span>Plan Actions</span>
              </div>
              <p className="text-sm text-gray-600 ml-10">
                Develop 12-month action plan with budget estimates and implementation timeline
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Documentation Resources
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <a
              href="/docs/Trust Mechanism Maturity Model for AI Professional Development Programs.docx"
              download
              className="flex items-center gap-3 p-3 bg-white rounded-lg border border-purple-200 hover:border-purple-400 transition-all group"
            >
              <FileText className="w-5 h-5 text-purple-600" />
              <div className="flex-1">
                <div className="font-medium text-sm">Trust Mechanism Maturity Model</div>
                <div className="text-xs text-gray-600">Complete 5-level framework guide (40 KB)</div>
              </div>
              <Download className="w-4 h-4 text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="/docs/Trust Mechanism Taxonomy for AI Professional Development Programs.docx"
              download
              className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-200 hover:border-blue-400 transition-all group"
            >
              <FileText className="w-5 h-5 text-blue-600" />
              <div className="flex-1">
                <div className="font-medium text-sm">Trust Mechanism Taxonomy</div>
                <div className="text-xs text-gray-600">Classification system guide (58 KB)</div>
              </div>
              <Download className="w-4 h-4 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Maturity Assessment Tab
  const MaturityAssessmentTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Current Trust Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">Current State</div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: currentProfile.color }}></div>
                  <div>
                    <div className="font-bold text-lg">{currentProfile.level}</div>
                    <div className="text-sm" style={{ color: currentProfile.color }}>{currentProfile.status}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-600 mt-2">{currentProfile.description}</div>
                <div className="text-2xl font-bold mt-2">{currentAvg.toFixed(1)}/5.0</div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">Target State</div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: targetProfile.color }}></div>
                  <div>
                    <div className="font-bold text-lg">{targetProfile.level}</div>
                    <div className="text-sm" style={{ color: targetProfile.color }}>{targetProfile.status}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-600 mt-2">{targetProfile.description}</div>
                <div className="text-2xl font-bold mt-2">{targetAvg.toFixed(1)}/5.0</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dimension Assessment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {dimensions.map(dim => {
            const Icon = dim.icon;
            const dimData = assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions];
            return (
              <div key={dim.id} className="border-b pb-6 last:border-b-0 last:pb-0">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${dim.color}20` }}>
                    <Icon className="w-5 h-5" style={{ color: dim.color }} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{dim.name}</h4>
                    <p className="text-sm text-gray-600">{dim.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Current Maturity Level: {dimData.current}
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={dimData.current}
                      onChange={(e) => updateDimension(dim.id, 'current', parseInt(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>Initial</span>
                      <span>Developing</span>
                      <span>Defined</span>
                      <span>Managed</span>
                      <span>Optimizing</span>
                    </div>
                    <div className="mt-2 text-sm p-2 rounded" style={{ backgroundColor: maturityLevels[dimData.current as keyof typeof maturityLevels].color + '20' }}>
                      <strong>{maturityLevels[dimData.current as keyof typeof maturityLevels].label}:</strong>{' '}
                      {maturityLevels[dimData.current as keyof typeof maturityLevels].description}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Target Maturity Level: {dimData.target}
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="1"
                      value={dimData.target}
                      onChange={(e) => updateDimension(dim.id, 'target', parseInt(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>Initial</span>
                      <span>Developing</span>
                      <span>Defined</span>
                      <span>Managed</span>
                      <span>Optimizing</span>
                    </div>
                    <div className="mt-2 text-sm p-2 rounded" style={{ backgroundColor: maturityLevels[dimData.target as keyof typeof maturityLevels].color + '20' }}>
                      <strong>{maturityLevels[dimData.target as keyof typeof maturityLevels].label}:</strong>{' '}
                      {maturityLevels[dimData.target as keyof typeof maturityLevels].description}
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium mb-2">Evidence & Notes</label>
                  <textarea
                    rows={3}
                    value={dimData.evidence}
                    onChange={(e) => updateDimension(dim.id, 'evidence', e.target.value)}
                    placeholder="Describe current validation mechanisms, evidence of maturity level, and improvement priorities..."
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Maturity Visualization</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-4 text-center">Radar Chart: Current vs Target</h4>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={dimensions.map(dim => ({
                  dimension: dim.name.split(' ')[0],
                  current: assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions].current,
                  target: assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions].target
                }))}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="dimension" />
                  <PolarRadiusAxis domain={[0, 5]} />
                  <Radar name="Current" dataKey="current" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
                  <Radar name="Target" dataKey="target" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-center">Gap Analysis</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dimensions.map(dim => {
                  const dimData = assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions];
                  return {
                    name: dim.name.split(' ')[0],
                    gap: dimData.target - dimData.current
                  };
                })}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 4]} />
                  <Tooltip />
                  <Bar dataKey="gap" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // Taxonomy Browser Tab
  const TaxonomyBrowserTab = () => (
    <div className="space-y-6">
      <Alert className="border-purple-200 bg-purple-50">
        <Globe className="h-4 w-4 text-purple-600" />
        <AlertDescription className="text-purple-900">
          <strong>Trust Mechanism Taxonomy:</strong> Explore 40+ validation mechanisms organized into 7 strategic categories.
          Select mechanisms to strengthen your program&apos;s external validation and build stakeholder trust.
        </AlertDescription>
      </Alert>

      {taxonomyCategories.map(category => {
        const Icon = category.icon;
        return (
          <Card key={category.id}>
            <CardHeader className="border-b" style={{ backgroundColor: `${category.color}10` }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${category.color}20` }}>
                  <Icon className="w-6 h-6" style={{ color: category.color }} />
                </div>
                <div className="flex-1">
                  <CardTitle>{category.name}</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">{category.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold" style={{ color: category.color }}>
                    {category.mechanisms.length}
                  </div>
                  <div className="text-xs text-gray-600">mechanisms</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                {category.mechanisms.map(mechanism => (
                  <div key={mechanism.name} className="flex items-start gap-3 p-3 rounded-lg border hover:border-gray-400 transition-all">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-sm">{mechanism.name}</h4>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          mechanism.level === 'High' ? 'bg-green-100 text-green-700' :
                          mechanism.level === 'Medium-High' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {mechanism.level}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{mechanism.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  // Action Planning Tab
  const ActionPlanningTab = () => {
    const priorityDimensions = dimensions
      .map(dim => {
        const dimData = assessmentData.dimensions[dim.id as keyof typeof assessmentData.dimensions];
        return {
          ...dim,
          gap: dimData.target - dimData.current,
          current: dimData.current,
          target: dimData.target
        };
      })
      .filter(d => d.gap > 0)
      .sort((a, b) => b.gap - a.gap);

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>12-Month Action Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert className="border-blue-200 bg-blue-50">
              <Target className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-900">
                <strong>Priority Focus:</strong> Based on your assessment, focus on dimensions with the largest
                maturity gaps first. Implement quick wins in Q1-Q2, build systematic processes in Q3-Q4.
              </AlertDescription>
            </Alert>

            <div>
              <h4 className="font-semibold mb-4">Priority Dimensions (Largest Gaps)</h4>
              <div className="space-y-3">
                {priorityDimensions.slice(0, 3).map((dim, idx) => {
                  const Icon = dim.icon;
                  return (
                    <div key={dim.id} className="flex items-center gap-3 p-4 border rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                      <Icon className="w-5 h-5" style={{ color: dim.color }} />
                      <div className="flex-1">
                        <div className="font-semibold">{dim.name}</div>
                        <div className="text-sm text-gray-600">
                          Current: Level {dim.current} → Target: Level {dim.target} (Gap: {dim.gap} levels)
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Card className="border-purple-200">
                <CardHeader className="bg-purple-50">
                  <CardTitle className="text-base">Q1-Q2: Foundation Building</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Document current validation mechanisms</span>
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Establish employer advisory board</span>
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Map competencies to industry standards</span>
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>Implement basic outcome tracking</span>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t">
                    <div className="text-xs text-gray-600">Estimated Investment</div>
                    <div className="text-lg font-bold text-purple-600">$10,000 - $25,000</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-200">
                <CardHeader className="bg-blue-50">
                  <CardTitle className="text-base">Q3-Q4: Systematic Implementation</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Launch third-party assessment pilot</span>
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Develop competency-based transcripts</span>
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Establish continuous improvement processes</span>
                    </li>
                    <li className="flex gap-2">
                      <ChevronRight className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Publish first annual outcomes report</span>
                    </li>
                  </ul>
                  <div className="mt-4 pt-4 border-t">
                    <div className="text-xs text-gray-600">Estimated Investment</div>
                    <div className="text-lg font-bold text-blue-600">$15,000 - $35,000</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-green-600" />
                  Quick Wins (0-3 Months)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="font-semibold text-sm">Low-Cost, High-Impact</div>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>• Survey graduates for employment outcomes</li>
                      <li>• Create public program outcomes dashboard</li>
                      <li>• Map competencies to O*NET framework</li>
                      <li>• Document industry partner testimonials</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <div className="font-semibold text-sm">Medium Investment</div>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>• Pilot employer satisfaction survey</li>
                      <li>• Launch digital credential badges</li>
                      <li>• Conduct comparative benchmarking study</li>
                      <li>• Develop competency portfolio templates</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Budget Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-purple-50 border border-purple-200">
                  <div className="text-sm text-gray-600 mb-1">Year 1 Total</div>
                  <div className="text-2xl font-bold text-purple-600">$25K - $60K</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="text-sm text-gray-600 mb-1">Timeline</div>
                  <div className="text-2xl font-bold text-blue-600">12 Months</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-green-50 border border-green-200">
                  <div className="text-sm text-gray-600 mb-1">Expected Maturity Gain</div>
                  <div className="text-2xl font-bold text-green-600">+1-2 Levels</div>
                </div>
              </div>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Note:</strong> Budget estimates vary based on program size, current infrastructure,
                  and selected trust mechanisms. Prioritize high-impact, lower-cost mechanisms first.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <Home className="w-4 h-4" />
            <span>AI CBE Assessment Suite</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Trust Mechanisms</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Trust Mechanisms: Maturity Model & Taxonomy
          </h1>
          <p className="text-gray-600">
            Integrated framework for assessing and implementing external validation mechanisms in AI CBE programs
          </p>
        </div>

        {/* Program Info */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Program Name</label>
                <input
                  type="text"
                  value={assessmentData.programInfo.name}
                  onChange={(e) => setAssessmentData(prev => ({
                    ...prev,
                    programInfo: { ...prev.programInfo, name: e.target.value }
                  }))}
                  placeholder="Enter program name"
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Assessor Name</label>
                <input
                  type="text"
                  value={assessmentData.programInfo.assessor}
                  onChange={(e) => setAssessmentData(prev => ({
                    ...prev,
                    programInfo: { ...prev.programInfo, assessor: e.target.value }
                  }))}
                  placeholder="Your name"
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Assessment Date</label>
                <input
                  type="date"
                  value={assessmentData.programInfo.date}
                  onChange={(e) => setAssessmentData(prev => ({
                    ...prev,
                    programInfo: { ...prev.programInfo, date: e.target.value }
                  }))}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Export Button */}
        <div className="mb-6 flex justify-end">
          <button
            onClick={exportData}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Assessment Data
          </button>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-4 w-full mb-6">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="maturity" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Maturity Assessment
            </TabsTrigger>
            <TabsTrigger value="taxonomy" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Taxonomy Browser
            </TabsTrigger>
            <TabsTrigger value="planning" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Action Planning
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <OverviewTab />
          </TabsContent>

          <TabsContent value="maturity">
            <MaturityAssessmentTab />
          </TabsContent>

          <TabsContent value="taxonomy">
            <TaxonomyBrowserTab />
          </TabsContent>

          <TabsContent value="planning">
            <ActionPlanningTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TrustMechanismsPage;
