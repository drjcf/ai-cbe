"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ResponsiveContainer, Cell
} from 'recharts';
import {
  ClipboardList, MessageSquare, FileText, Download, AlertCircle,
  CheckCircle, Clock, User, ChevronRight,
  Home, PlayCircle, Trash2, Target, BookOpen
} from 'lucide-react';

const AssessmentInterviewPlatform = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [assessmentMode, setAssessmentMode] = useState('rapid'); // 'rapid' or 'full'
  const [_interviewState, setInterviewState] = useState('setup'); // 'setup', 'active', 'completed'
  
  const [programData, setProgramData] = useState({
    name: '',
    contact: '',
    assessor: '',
    date: new Date().toISOString().split('T')[0],
    mode: 'rapid',
    documentsReceived: {
      competencyFramework: false,
      sampleCredential: false,
      assessmentExample: false,
      syllabus: false,
      outcomeData: false
    }
  });

  const [rubricScores, setRubricScores] = useState({
    competencyDefinition: { score: 0, evidence: '', notes: '' },
    assessmentStrategy: { score: 0, evidence: '', notes: '' },
    progressionLogic: { score: 0, evidence: '', notes: '' },
    externalValidation: { score: 0, evidence: '', notes: '' },
    transparency: { score: 0, evidence: '', notes: '' },
    formativeAssessment: { score: 0, evidence: '', notes: '' },
    continuousImprovement: { score: 0, evidence: '', notes: '' },
    aiCompetencyQuality: { score: 0, evidence: '', notes: '' }
  });

  const [rapidQuestions, setRapidQuestions] = useState([
    {
      id: 'q1',
      section: 'competency',
      question: 'In one sentence, what makes your program different from just &quot;taking a course&quot; in AI?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q2',
      section: 'competency',
      question: 'Pick one competency from your program. What exactly must a learner demonstrate to show mastery?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q3',
      section: 'competency',
      question: 'Can a learner finish your program without being competent in some areas? Or must they demonstrate mastery of every competency?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q4',
      section: 'assessment',
      question: 'What percentage of your assessments are knowledge-based vs. performance-based?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q5',
      section: 'assessment',
      question: 'Show me one example of how a learner proves they can apply AI skills, not just explain concepts.',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q6',
      section: 'assessment',
      question: 'If someone doesn\'t demonstrate competency on an assessment, what happens?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q7',
      section: 'validation',
      question: 'How do employers know that someone who completes your program is genuinely competent?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q8',
      section: 'validation',
      question: 'Who outside your organization validates that your competencies and assessments are rigorous?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q9',
      section: 'validation',
      question: 'Do you collect any data about what happens to learners after they complete your program?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q10',
      section: 'transparency',
      question: 'When someone completes your program, what do they receive? What does it show?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    },
    {
      id: 'q11',
      section: 'transparency',
      question: 'Are your competencies publicly available so prospective learners can see what they\'ll demonstrate?',
      response: '',
      redFlags: [],
      greenFlags: [],
      followUp: ''
    }
  ]);

  const [redFlags, setRedFlags] = useState({
    noCompetencies: false,
    knowledgeTests: false,
    completionEqualsCredential: false,
    fixedTime: false,
    noValidation: false,
    vagueOutcomes: false,
    opaqueCredentials: false,
    competenciesNotPublic: false,
    noEmployerInvolvement: false,
    noImprovement: false
  });

  const [greenFlags, setGreenFlags] = useState({
    clearCompetencies: false,
    authenticAssessment: false,
    masteryBased: false,
    namedEmployers: false,
    outcomeData: false,
    transparentCredentials: false,
    flexiblePacing: false,
    externalEvaluators: false,
    publishedFramework: false,
    selfAware: false
  });

  const dimensions = [
    {
      id: 'competencyDefinition',
      name: 'Competency Definition & Clarity',
      shortName: 'Competency',
      description: 'Are competencies explicit, measurable, and action-oriented?'
    },
    {
      id: 'assessmentStrategy',
      name: 'Assessment Strategy & Authenticity',
      shortName: 'Assessment',
      description: 'Do assessments measure application and transfer, not just recall?'
    },
    {
      id: 'progressionLogic',
      name: 'Progression Logic & Mastery',
      shortName: 'Progression',
      description: 'Is advancement based on demonstrated mastery or seat time?'
    },
    {
      id: 'externalValidation',
      name: 'External Validation & Trust',
      shortName: 'Validation',
      description: 'How do employers/experts validate program quality?'
    },
    {
      id: 'transparency',
      name: 'Transparency to Stakeholders',
      shortName: 'Transparency',
      description: 'Can learners/employers see what competencies were demonstrated?'
    },
    {
      id: 'formativeAssessment',
      name: 'Formative Assessment & Support',
      shortName: 'Support',
      description: 'Does the program provide ongoing feedback and learner support?'
    },
    {
      id: 'continuousImprovement',
      name: 'Continuous Improvement',
      shortName: 'Improvement',
      description: 'Does the program systematically collect and use data?'
    },
    {
      id: 'aiCompetencyQuality',
      name: 'AI-Specific Competency Quality',
      shortName: 'AI Quality',
      description: 'Are AI competencies well-designed and comprehensive?'
    }
  ];

  const rubricLevels = {
    1: { label: 'Level 1: Awareness-Only/Weak', color: '#ef4444', description: 'Not competency-based' },
    2: { label: 'Level 2: Emerging', color: '#f59e0b', description: 'Some competency elements' },
    3: { label: 'Level 3: Competency-Focused', color: '#eab308', description: 'Meets quality standards' },
    4: { label: 'Level 4: Exemplary', color: '#22c55e', description: 'Gold standard practices' }
  };

  const updateQuestion = (id: string, field: string, value: string | string[]) => {
    setRapidQuestions(prev => prev.map(q =>
      q.id === id ? { ...q, [field]: value } : q
    ));
  };

  const updateRubricScore = (dimension: string, field: string, value: number | string) => {
    setRubricScores(prev => ({
      ...prev,
      [dimension]: { ...prev[dimension as keyof typeof prev], [field]: value }
    }));
  };

  const calculateRapidScore = () => {
    const sections = {
      competency: 0,
      assessment: 0,
      validation: 0,
      transparency: 0
    };
    
    // Simple heuristic based on green flags and responses
    const competencyQs = rapidQuestions.filter(q => q.section === 'competency');
    const hasGoodCompetencyResponses = competencyQs.every(q => q.response.length > 50);
    sections.competency = hasGoodCompetencyResponses ? 3 : 2;
    
    const assessmentQs = rapidQuestions.filter(q => q.section === 'assessment');
    const hasGoodAssessmentResponses = assessmentQs.every(q => q.response.length > 50);
    sections.assessment = hasGoodAssessmentResponses ? 3 : 2;
    
    const validationQs = rapidQuestions.filter(q => q.section === 'validation');
    const hasGoodValidationResponses = validationQs.every(q => q.response.length > 50);
    sections.validation = hasGoodValidationResponses ? 3 : 2;
    
    const transparencyQs = rapidQuestions.filter(q => q.section === 'transparency');
    const hasGoodTransparencyResponses = transparencyQs.every(q => q.response.length > 50);
    sections.transparency = hasGoodTransparencyResponses ? 3 : 2;
    
    const total = Object.values(sections).reduce((a, b) => a + b, 0);
    return { sections, total };
  };

  const calculateTotalScore = () => {
    const scores = Object.values(rubricScores);
    const total = scores.reduce((sum, dim) => sum + dim.score, 0);
    const average = total / scores.length;
    return { total, average: average.toFixed(1) };
  };

  const getScoreClassification = (average: number) => {
    if (average < 2) return { level: 'Not Competency-Based', color: '#ef4444', recommendation: 'Significant concerns. Not suitable for professional development claiming "competency".' };
    if (average < 3) return { level: 'Emerging Competency-Based', color: '#f59e0b', recommendation: 'May be suitable for awareness-building. Verify claims carefully.' };
    if (average < 4) return { level: 'Competency-Based with Quality Standards', color: '#eab308', recommendation: 'Meets quality standards. Can be trusted for professional development.' };
    return { level: 'Exemplary Competency-Based Education', color: '#22c55e', recommendation: 'Gold standard. Can serve as model for field.' };
  };

  const exportAssessment = () => {
    const data = {
      program: programData,
      mode: assessmentMode,
      rubricScores,
      rapidQuestions: assessmentMode === 'rapid' ? rapidQuestions : null,
      redFlags,
      greenFlags,
      totalScore: calculateTotalScore(),
      classification: getScoreClassification(parseFloat(calculateTotalScore().average)),
      date: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assessment-${programData.name.replace(/\s+/g, '-')}-${programData.date}.json`;
    a.click();
  };

  const radarData = dimensions.map(dim => ({
    dimension: dim.shortName,
    score: rubricScores[dim.id as keyof typeof rubricScores].score
  }));

  const HomePage = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8 rounded-lg">
        <h1 className="text-3xl font-bold mb-2">AI Program Assessment & Interview Platform</h1>
        <p className="text-lg opacity-90">Conduct systematic assessments using evidence-based rubrics and interview protocols</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow border-2 border-blue-200"
          onClick={() => {
            setAssessmentMode('rapid');
            setActiveTab('setup');
          }}
        >
          <CardContent className="pt-6">
            <Clock className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Rapid Assessment (30-40 min)</h3>
            <p className="text-sm text-gray-600 mb-4">Quick screening with 11 key questions and rapid scoring</p>
            <ul className="text-sm space-y-1">
              <li>✓ Pre-interview document request</li>
              <li>✓ Structured interview questions</li>
              <li>✓ Real-time flag tracking</li>
              <li>✓ 4-section scoring (12 points)</li>
            </ul>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow border-2 border-purple-200"
          onClick={() => {
            setAssessmentMode('full');
            setActiveTab('setup');
          }}
        >
          <CardContent className="pt-6">
            <ClipboardList className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Full Assessment (90-120 min)</h3>
            <p className="text-sm text-gray-600 mb-4">Comprehensive evaluation with 8-dimension rubric</p>
            <ul className="text-sm space-y-1">
              <li>✓ Complete document review</li>
              <li>✓ In-depth interview protocol</li>
              <li>✓ Evidence documentation</li>
              <li>✓ 8-dimension rubric (32 points)</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Assessment Framework Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Rapid Assessment (30-40 min)</h4>
              <p className="text-sm text-gray-600 mb-3">For initial screening of many programs or quick quality checks</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>11 critical screening questions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>4 key dimensions scored (3 points each)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Red/green flag tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>Quick classification (10-12 = High Quality)</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Full Assessment (90-120 min)</h4>
              <p className="text-sm text-gray-600 mb-3">For comprehensive program evaluation and detailed analysis</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span>8 dimensions with 4-level rubric</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span>Detailed evidence collection</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span>Complete interview protocol</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span>Comprehensive scoring (32 points)</span>
                </div>
              </div>
            </div>
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Assessment Philosophy:</strong> This platform helps you systematically gather evidence to determine if programs are truly competency-based or merely awareness-focused. Stay curious, probe for specifics, and distinguish claims from evidence.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );

  const SetupTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Assessment Setup - {assessmentMode === 'rapid' ? 'Rapid' : 'Full'} Mode
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Program Name</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={programData.name}
                onChange={(e) => setProgramData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="AI Professional Certificate Program"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Primary Contact</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={programData.contact}
                onChange={(e) => setProgramData(prev => ({ ...prev, contact: e.target.value }))}
                placeholder="Program Director Name"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Assessor Name</label>
              <input
                type="text"
                className="w-full p-2 border rounded"
                value={programData.assessor}
                onChange={(e) => setProgramData(prev => ({ ...prev, assessor: e.target.value }))}
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Assessment Date</label>
              <input
                type="date"
                className="w-full p-2 border rounded"
                value={programData.date}
                onChange={(e) => setProgramData(prev => ({ ...prev, date: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Pre-Interview Documents
          </CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            {assessmentMode === 'rapid' 
              ? 'Request these 3 items 3-5 days before interview' 
              : 'Request these documents 7-10 days before interview'}
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3 border rounded hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={programData.documentsReceived.competencyFramework}
                onChange={(e) => setProgramData(prev => ({
                  ...prev,
                  documentsReceived: { ...prev.documentsReceived, competencyFramework: e.target.checked }
                }))}
                className="w-4 h-4"
              />
              <div className="flex-1">
                <div className="font-medium">Competency Framework / Learning Outcomes</div>
                <div className="text-sm text-gray-600">Complete list of what graduates can demonstrate</div>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 border rounded hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={programData.documentsReceived.sampleCredential}
                onChange={(e) => setProgramData(prev => ({
                  ...prev,
                  documentsReceived: { ...prev.documentsReceived, sampleCredential: e.target.checked }
                }))}
                className="w-4 h-4"
              />
              <div className="flex-1">
                <div className="font-medium">Sample Certificate/Transcript</div>
                <div className="text-sm text-gray-600">What learners receive upon completion</div>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 border rounded hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={programData.documentsReceived.assessmentExample}
                onChange={(e) => setProgramData(prev => ({
                  ...prev,
                  documentsReceived: { ...prev.documentsReceived, assessmentExample: e.target.checked }
                }))}
                className="w-4 h-4"
              />
              <div className="flex-1">
                <div className="font-medium">Assessment Example</div>
                <div className="text-sm text-gray-600">How competency is measured</div>
              </div>
            </label>

            {assessmentMode === 'full' && (
              <>
                <label className="flex items-center gap-3 p-3 border rounded hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={programData.documentsReceived.syllabus}
                    onChange={(e) => setProgramData(prev => ({
                      ...prev,
                      documentsReceived: { ...prev.documentsReceived, syllabus: e.target.checked }
                    }))}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="font-medium">Sample Syllabus / Program Overview</div>
                    <div className="text-sm text-gray-600">Structure and sequence of learning</div>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 border rounded hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={programData.documentsReceived.outcomeData}
                    onChange={(e) => setProgramData(prev => ({
                      ...prev,
                      documentsReceived: { ...prev.documentsReceived, outcomeData: e.target.checked }
                    }))}
                    className="w-4 h-4"
                  />
                  <div className="flex-1">
                    <div className="font-medium">Outcome Data (if available)</div>
                    <div className="text-sm text-gray-600">Employment rates, satisfaction, etc.</div>
                  </div>
                </label>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <button
          onClick={() => {
            setInterviewState('active');
            setActiveTab(assessmentMode === 'rapid' ? 'rapid-interview' : 'full-rubric');
          }}
          className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2"
          disabled={!programData.name}
        >
          <PlayCircle className="w-5 h-5" />
          Start Assessment Interview
        </button>
      </div>
    </div>
  );

  const RapidInterviewTab = () => {
    const groupedQuestions = {
      competency: rapidQuestions.filter(q => q.section === 'competency'),
      assessment: rapidQuestions.filter(q => q.section === 'assessment'),
      validation: rapidQuestions.filter(q => q.section === 'validation'),
      transparency: rapidQuestions.filter(q => q.section === 'transparency')
    };

    const sectionInfo = {
      competency: { title: 'Section 1: Competency Foundations (8-10 min)', color: 'blue' },
      assessment: { title: 'Section 2: Assessment Approach (8-10 min)', color: 'green' },
      validation: { title: 'Section 3: External Validation (8-10 min)', color: 'purple' },
      transparency: { title: 'Section 4: Credential Transparency (5-7 min)', color: 'orange' }
    };

    return (
      <div className="space-y-6">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Rapid Assessment Interview</h3>
                <p className="text-sm text-gray-600">Target: 30-40 minutes total</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {rapidQuestions.filter(q => q.response.length > 0).length} / {rapidQuestions.length}
                </div>
                <div className="text-sm text-gray-600">Questions completed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {Object.entries(groupedQuestions).map(([section, questions]) => (
          <Card key={section}>
            <CardHeader className={`bg-${sectionInfo[section as keyof typeof sectionInfo].color}-50`}>
              <CardTitle>{sectionInfo[section as keyof typeof sectionInfo].title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {questions.map((q, idx) => (
                <div key={q.id} className="border-b pb-6 last:border-b-0">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold mb-2">{q.question}</div>
                      <textarea
                        className="w-full p-3 border rounded text-sm"
                        rows={4}
                        value={q.response}
                        onChange={(e) => updateQuestion(q.id, 'response', e.target.value)}
                        placeholder="Type the program's response here..."
                      />
                    </div>
                  </div>

                  <div className="ml-11 space-y-2">
                    <div>
                      <label className="block text-sm font-medium mb-1">Red Flags Observed</label>
                      <textarea
                        className="w-full p-2 border rounded text-sm bg-red-50"
                        rows={2}
                        value={q.redFlags.join('\n')}
                        onChange={(e) => updateQuestion(q.id, 'redFlags', e.target.value.split('\n'))}
                        placeholder="Note any concerning responses..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Green Flags Observed</label>
                      <textarea
                        className="w-full p-2 border rounded text-sm bg-green-50"
                        rows={2}
                        value={q.greenFlags.join('\n')}
                        onChange={(e) => updateQuestion(q.id, 'greenFlags', e.target.value.split('\n'))}
                        placeholder="Note any positive indicators..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Follow-up Notes</label>
                      <input
                        type="text"
                        className="w-full p-2 border rounded text-sm"
                        value={q.followUp}
                        onChange={(e) => updateQuestion(q.id, 'followUp', e.target.value)}
                        placeholder="Additional probes or clarifications needed..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}

        <Card>
          <CardHeader>
            <CardTitle>Overall Red & Green Flags</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Red Flags (Check if observed)
                </h4>
                <div className="space-y-2">
                  {Object.entries(redFlags).map(([key, value]) => (
                    <label key={key} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) => setRedFlags(prev => ({ ...prev, [key]: e.target.checked }))}
                        className="w-4 h-4"
                      />
                      <span>
                        {key === 'noCompetencies' && 'Cannot articulate clear competencies'}
                        {key === 'knowledgeTests' && 'Assessment primarily knowledge tests'}
                        {key === 'completionEqualsCredential' && 'Completion equals credential (no mastery)'}
                        {key === 'fixedTime' && 'Fixed time requirements'}
                        {key === 'noValidation' && 'No external validation'}
                        {key === 'vagueOutcomes' && 'Vague about outcomes/no data'}
                        {key === 'opaqueCredentials' && 'Opaque credentials'}
                        {key === 'competenciesNotPublic' && 'Competencies not publicly available'}
                        {key === 'noEmployerInvolvement' && 'No employer involvement'}
                        {key === 'noImprovement' && 'No continuous improvement process'}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="mt-3 p-3 bg-red-50 rounded">
                  <div className="font-medium text-red-800">
                    Total Red Flags: {Object.values(redFlags).filter(Boolean).length}
                  </div>
                  <div className="text-sm text-red-700">
                    {Object.values(redFlags).filter(Boolean).length >= 4 && '⚠️ Serious quality concerns'}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-green-700 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Green Flags (Check if observed)
                </h4>
                <div className="space-y-2">
                  {Object.entries(greenFlags).map(([key, value]) => (
                    <label key={key} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) => setGreenFlags(prev => ({ ...prev, [key]: e.target.checked }))}
                        className="w-4 h-4"
                      />
                      <span>
                        {key === 'clearCompetencies' && 'Clear, demonstrable competencies'}
                        {key === 'authenticAssessment' && 'Authentic performance assessments'}
                        {key === 'masteryBased' && 'Mastery-based progression'}
                        {key === 'namedEmployers' && 'Named employer partners'}
                        {key === 'outcomeData' && 'Outcome data collected'}
                        {key === 'transparentCredentials' && 'Transparent credentials'}
                        {key === 'flexiblePacing' && 'Flexible pacing (competency-based)'}
                        {key === 'externalEvaluators' && 'External evaluators involved'}
                        {key === 'publishedFramework' && 'Published competency framework'}
                        {key === 'selfAware' && 'Self-aware about gaps'}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="mt-3 p-3 bg-green-50 rounded">
                  <div className="font-medium text-green-800">
                    Total Green Flags: {Object.values(greenFlags).filter(Boolean).length}
                  </div>
                  <div className="text-sm text-green-700">
                    {Object.values(greenFlags).filter(Boolean).length >= 6 && '✓ Strong quality indicators'}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <button
            onClick={() => setActiveTab('rapid-scoring')}
            className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2"
          >
            View Scoring & Results
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  const RapidScoringTab = () => {
    const { sections, total } = calculateRapidScore();
    
    const classification = 
      total >= 10 ? { level: 'High Quality', color: '#22c55e', action: 'Recommend for full assessment' } :
      total >= 7 ? { level: 'Moderate/Mixed', color: '#eab308', action: 'Follow-up questions needed' } :
      total >= 4 ? { level: 'Low Quality', color: '#f59e0b', action: 'Not suitable as CBE' } :
      { level: 'Not Competency-Based', color: '#ef4444', action: 'Exclude from analysis' };

    const redFlagCount = Object.values(redFlags).filter(Boolean).length;
    const greenFlagCount = Object.values(greenFlags).filter(Boolean).length;

    return (
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl font-bold" style={{ color: classification.color }}>
                {total}/12
              </div>
              <div className="text-sm text-gray-600">Total Score</div>
              <div className="text-xs mt-1 font-medium" style={{ color: classification.color }}>
                {classification.level}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-red-600">{redFlagCount}</div>
              <div className="text-sm text-gray-600">Red Flags</div>
              {redFlagCount >= 4 && (
                <div className="text-xs mt-1 text-red-600 font-medium">⚠️ Serious concerns</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-green-600">{greenFlagCount}</div>
              <div className="text-sm text-gray-600">Green Flags</div>
              {greenFlagCount >= 6 && (
                <div className="text-xs mt-1 text-green-600 font-medium">✓ Strong indicators</div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Rapid Assessment Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert style={{ backgroundColor: `${classification.color}20`, borderColor: classification.color }}>
                <div className="font-bold" style={{ color: classification.color }}>
                  {classification.level}
                </div>
                <AlertDescription className="mt-1">
                  <strong>Recommended Action:</strong> {classification.action}
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <h4 className="font-semibold">Section Scores</h4>
                {Object.entries(sections).map(([section, score]) => (
                  <div key={section} className="flex items-center justify-between p-3 border rounded">
                    <div className="flex-1">
                      <div className="font-medium capitalize">{section}</div>
                      <div className="text-sm text-gray-600">
                        {score === 3 && 'Strong - Clear evidence of competency-based design'}
                        {score === 2 && 'Moderate - Some competency elements present'}
                        {score === 1 && 'Weak - Minimal or unclear competency focus'}
                      </div>
                    </div>
                    <div className="text-2xl font-bold" style={{ 
                      color: score === 3 ? '#22c55e' : score === 2 ? '#eab308' : '#ef4444' 
                    }}>
                      {score}/3
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Decision Tree Guidance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {total >= 10 && redFlagCount < 4 && (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription>
                    <strong className="text-green-800">✅ Recommend for Full Assessment</strong>
                    <ul className="mt-2 space-y-1 text-sm text-green-700">
                      <li>• Schedule 90-minute comprehensive interview</li>
                      <li>• Request full documentation package</li>
                      <li>• Priority candidate for field study</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {total >= 7 && total < 10 && (
                <Alert className="bg-yellow-50 border-yellow-200">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription>
                    <strong className="text-yellow-800">⚠️ Moderate Quality - Clarify</strong>
                    <ul className="mt-2 space-y-1 text-sm text-yellow-700">
                      <li>• Send email follow-up questions</li>
                      <li>• Verify specific claims with evidence</li>
                      <li>• May include with caveats or exclude if red flags persist</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {(total < 7 || redFlagCount >= 4) && (
                <Alert className="bg-red-50 border-red-200">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription>
                    <strong className="text-red-800">❌ Not Competency-Based</strong>
                    <ul className="mt-2 space-y-1 text-sm text-red-700">
                      <li>• Exclude from CBE program analysis</li>
                      <li>• Consider consumer advisory if publicly marketed as CBE</li>
                      <li>• Document as example of non-CBE approach</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <button
            onClick={exportAssessment}
            className="px-6 py-3 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Export Assessment
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2"
          >
            Generate Report
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  const FullRubricTab = () => (
    <div className="space-y-6">
      <Card className="bg-purple-50 border-purple-200">
        <CardContent className="pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">Full Assessment - 8-Dimension Rubric</h3>
              <p className="text-sm text-gray-600">Score each dimension 1-4 based on evidence</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">
                {Object.values(rubricScores).filter(d => d.score > 0).length} / 8
              </div>
              <div className="text-sm text-gray-600">Dimensions scored</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {dimensions.map((dim, idx) => {
        const score = rubricScores[dim.id as keyof typeof rubricScores];
        return (
          <Card key={dim.id}>
            <CardHeader className={score.score > 0 ? 'bg-green-50' : ''}>
              <CardTitle className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <span>{dim.name}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 ml-10">{dim.description}</p>
                </div>
                {score.score > 0 && (
                  <div className="text-2xl font-bold" style={{ color: rubricLevels[score.score as keyof typeof rubricLevels].color }}>
                    {score.score}
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Score (1-4)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map(level => (
                    <button
                      key={level}
                      onClick={() => updateRubricScore(dim.id, 'score', level)}
                      className={`p-3 border-2 rounded transition-all ${
                        score.score === level 
                          ? 'border-purple-600 bg-purple-50' 
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                      style={{
                        borderColor: score.score === level ? rubricLevels[level as keyof typeof rubricLevels].color : undefined,
                        backgroundColor: score.score === level ? `${rubricLevels[level as keyof typeof rubricLevels].color}20` : undefined
                      }}
                    >
                      <div className="font-bold text-lg">{level}</div>
                      <div className="text-xs">{rubricLevels[level as keyof typeof rubricLevels].label.split(':')[1]}</div>
                    </button>
                  ))}
                </div>
                {score.score > 0 && (
                  <div className="mt-2 p-3 rounded" style={{ 
                    backgroundColor: `${rubricLevels[score.score as keyof typeof rubricLevels].color}20`,
                    borderLeft: `4px solid ${rubricLevels[score.score as keyof typeof rubricLevels].color}`
                  }}>
                    <div className="font-medium" style={{ color: rubricLevels[score.score as keyof typeof rubricLevels].color }}>
                      {rubricLevels[score.score as keyof typeof rubricLevels].label}
                    </div>
                    <div className="text-sm text-gray-700 mt-1">
                      {rubricLevels[score.score as keyof typeof rubricLevels].description}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Key Evidence</label>
                <textarea
                  className="w-full p-3 border rounded text-sm"
                  rows={3}
                  value={score.evidence}
                  onChange={(e) => updateRubricScore(dim.id, 'evidence', e.target.value)}
                  placeholder="Document specific evidence that supports this score (quotes, examples, documents reviewed)..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Assessment Notes</label>
                <textarea
                  className="w-full p-3 border rounded text-sm bg-gray-50"
                  rows={2}
                  value={score.notes}
                  onChange={(e) => updateRubricScore(dim.id, 'notes', e.target.value)}
                  placeholder="Strengths, concerns, follow-up questions..."
                />
              </div>
            </CardContent>
          </Card>
        );
      })}

      <div className="flex justify-end gap-4">
        <button
          onClick={() => setActiveTab('full-scoring')}
          className="px-6 py-3 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-2"
        >
          View Results & Analysis
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const FullScoringTab = () => {
    const { total, average } = calculateTotalScore();
    const classification = getScoreClassification(parseFloat(average));

    return (
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl font-bold" style={{ color: classification.color }}>
                {total}/32
              </div>
              <div className="text-sm text-gray-600">Total Score</div>
              <div className="text-xs mt-1 font-medium">
                Average: {average}/4.0
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl font-bold" style={{ color: classification.color }}>
                {classification.level.split(' ')[0]}
              </div>
              <div className="text-sm text-gray-600">Classification</div>
              <div className="text-xs mt-1 text-gray-500">
                {classification.level}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-blue-600">
                {Object.values(rubricScores).filter(d => d.score >= 3).length}/8
              </div>
              <div className="text-sm text-gray-600">Dimensions at Level 3+</div>
              <div className="text-xs mt-1 text-gray-500">Quality threshold</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Overall Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <Alert style={{ backgroundColor: `${classification.color}20`, borderColor: classification.color }}>
              <div className="font-bold text-lg" style={{ color: classification.color }}>
                {classification.level}
              </div>
              <AlertDescription className="mt-2">
                <strong>Recommendation:</strong> {classification.recommendation}
              </AlertDescription>
            </Alert>

            <div className="mt-6 space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Strongest Dimensions</h4>
                <div className="space-y-2">
                  {dimensions
                    .filter(d => rubricScores[d.id as keyof typeof rubricScores].score >= 3)
                    .map(d => (
                      <div key={d.id} className="flex items-center justify-between p-2 bg-green-50 rounded">
                        <span className="text-sm">{d.name}</span>
                        <span className="font-bold text-green-600">Level {rubricScores[d.id as keyof typeof rubricScores].score}</span>
                      </div>
                    ))}
                  {dimensions.filter(d => rubricScores[d.id as keyof typeof rubricScores].score >= 3).length === 0 && (
                    <div className="text-sm text-gray-500 italic">No dimensions at Level 3 or above</div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Weakest Dimensions</h4>
                <div className="space-y-2">
                  {dimensions
                    .filter(d => rubricScores[d.id as keyof typeof rubricScores].score > 0 && rubricScores[d.id as keyof typeof rubricScores].score < 3)
                    .map(d => (
                      <div key={d.id} className="flex items-center justify-between p-2 bg-orange-50 rounded">
                        <span className="text-sm">{d.name}</span>
                        <span className="font-bold text-orange-600">Level {rubricScores[d.id as keyof typeof rubricScores].score}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Dimension Scores</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dimensions.map(d => ({
                  name: d.shortName,
                  score: rubricScores[d.id as keyof typeof rubricScores].score
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis domain={[0, 4]} />
                  <Tooltip />
                  <Bar dataKey="score">
                    {dimensions.map((d, index) => (
                      <Cell key={`cell-${index}`} fill={
                        rubricScores[d.id as keyof typeof rubricScores].score >= 3 ? '#22c55e' :
                        rubricScores[d.id as keyof typeof rubricScores].score === 2 ? '#eab308' :
                        rubricScores[d.id as keyof typeof rubricScores].score === 1 ? '#f59e0b' : '#e5e7eb'
                      } />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quality Profile Radar</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="dimension" />
                  <PolarRadiusAxis domain={[0, 4]} />
                  <Radar 
                    name="Score" 
                    dataKey="score" 
                    stroke="#8b5cf6" 
                    fill="#8b5cf6" 
                    fillOpacity={0.6} 
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-4">
          <button
            onClick={exportAssessment}
            className="px-6 py-3 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Export Assessment
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className="px-6 py-3 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-2"
          >
            Generate Report
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  const ReportTab = () => {
    const score = assessmentMode === 'rapid' ? calculateRapidScore().total : calculateTotalScore().total;
    const maxScore = assessmentMode === 'rapid' ? 12 : 32;
    const average = assessmentMode === 'rapid' ? (score / 4).toFixed(1) : calculateTotalScore().average;
    const classification = assessmentMode === 'rapid' 
      ? (score >= 10 ? 'High Quality' : score >= 7 ? 'Moderate' : score >= 4 ? 'Low Quality' : 'Not CBE')
      : getScoreClassification(parseFloat(average)).level;

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Assessment Summary Report</CardTitle>
            <p className="text-sm text-gray-600">
              {programData.name} - {assessmentMode === 'rapid' ? 'Rapid' : 'Full'} Assessment
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Program Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Program:</span>
                    <span className="font-medium">{programData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Contact:</span>
                    <span className="font-medium">{programData.contact}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Assessor:</span>
                    <span className="font-medium">{programData.assessor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{programData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Assessment Type:</span>
                    <span className="font-medium">{assessmentMode === 'rapid' ? 'Rapid (30-40 min)' : 'Full (90-120 min)'}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Assessment Results</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Score:</span>
                    <span className="font-bold text-lg">{score}/{maxScore}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average:</span>
                    <span className="font-bold">{average}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Classification:</span>
                    <span className="font-bold">{classification}</span>
                  </div>
                  {assessmentMode === 'rapid' && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Red Flags:</span>
                        <span className="font-medium text-red-600">
                          {Object.values(redFlags).filter(Boolean).length}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Green Flags:</span>
                        <span className="font-medium text-green-600">
                          {Object.values(greenFlags).filter(Boolean).length}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Documents Reviewed</h4>
              <div className="grid md:grid-cols-2 gap-2 text-sm">
                {Object.entries(programData.documentsReceived).map(([doc, received]) => (
                  <div key={doc} className="flex items-center gap-2">
                    {received ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-gray-400" />
                    )}
                    <span className={received ? '' : 'text-gray-500'}>
                      {doc.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {assessmentMode === 'rapid' && (
              <div>
                <h4 className="font-semibold mb-3">Key Findings</h4>
                <div className="space-y-3">
                  {Object.values(redFlags).filter(Boolean).length > 0 && (
                    <div className="border-l-4 border-red-500 pl-4 py-2">
                      <div className="font-medium text-red-800 mb-1">Red Flags Identified:</div>
                      <ul className="text-sm space-y-1 list-disc pl-5">
                        {Object.entries(redFlags)
                          .filter(([_, value]) => value)
                          .map(([key, _]) => (
                            <li key={key}>
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}

                  {Object.values(greenFlags).filter(Boolean).length > 0 && (
                    <div className="border-l-4 border-green-500 pl-4 py-2">
                      <div className="font-medium text-green-800 mb-1">Green Flags Identified:</div>
                      <ul className="text-sm space-y-1 list-disc pl-5">
                        {Object.entries(greenFlags)
                          .filter(([_, value]) => value)
                          .map(([key, _]) => (
                            <li key={key}>
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {assessmentMode === 'full' && (
              <div>
                <h4 className="font-semibold mb-3">Dimension Scores</h4>
                <div className="space-y-2">
                  {dimensions.map(dim => (
                    <div key={dim.id} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex-1">
                        <div className="font-medium">{dim.name}</div>
                        {rubricScores[dim.id as keyof typeof rubricScores].evidence && (
                          <div className="text-xs text-gray-600 mt-1">
                            {rubricScores[dim.id as keyof typeof rubricScores].evidence.slice(0, 100)}...
                          </div>
                        )}
                      </div>
                      <div className="text-2xl font-bold" style={{
                        color: rubricScores[dim.id as keyof typeof rubricScores].score >= 3 ? '#22c55e' :
                               rubricScores[dim.id as keyof typeof rubricScores].score === 2 ? '#eab308' :
                               rubricScores[dim.id as keyof typeof rubricScores].score === 1 ? '#f59e0b' : '#e5e7eb'
                      }}>
                        {rubricScores[dim.id as keyof typeof rubricScores].score}/4
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h4 className="font-semibold mb-3">Recommendations</h4>
              <div className="space-y-2 text-sm">
                {classification.includes('Not') && (
                  <Alert className="bg-red-50 border-red-200">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription>
                      <strong>Not Recommended:</strong> Program does not meet competency-based education standards. 
                      Significant redesign needed before it can be considered credible.
                    </AlertDescription>
                  </Alert>
                )}
                {classification.includes('Emerging') && (
                  <Alert className="bg-orange-50 border-orange-200">
                    <AlertCircle className="h-4 w-4 text-orange-600" />
                    <AlertDescription>
                      <strong>Proceed with Caution:</strong> Program shows some competency-based elements but lacks 
                      sufficient rigor or validation. May be suitable for awareness-level training only.
                    </AlertDescription>
                  </Alert>
                )}
                {classification.includes('Quality Standards') && (
                  <Alert className="bg-green-50 border-green-200">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription>
                      <strong>Recommended:</strong> Program meets competency-based education quality standards. 
                      Can be trusted for professional development with appropriate learner fit.
                    </AlertDescription>
                  </Alert>
                )}
                {classification.includes('Exemplary') && (
                  <Alert className="bg-blue-50 border-blue-200">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <AlertDescription>
                      <strong>Highly Recommended:</strong> Exemplary program demonstrating gold standard practices. 
                      Can serve as model for field and trusted for critical skill development.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Export Options</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <button
                onClick={exportAssessment}
                className="p-4 border-2 border-gray-300 rounded hover:border-blue-500 hover:bg-blue-50 transition-all"
              >
                <Download className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                <div className="font-semibold">Export JSON</div>
                <div className="text-xs text-gray-600">Raw data for analysis</div>
              </button>

              <button
                onClick={() => window.print()}
                className="p-4 border-2 border-gray-300 rounded hover:border-purple-500 hover:bg-purple-50 transition-all"
              >
                <FileText className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                <div className="font-semibold">Print Report</div>
                <div className="text-xs text-gray-600">PDF-ready format</div>
              </button>

              <button
                onClick={() => {
                  const summary = `Assessment Summary
Program: ${programData.name}
Score: ${score}/${maxScore}
Classification: ${classification}
Date: ${programData.date}
Assessor: ${programData.assessor}`;
                  navigator.clipboard.writeText(summary);
                  alert('Summary copied to clipboard!');
                }}
                className="p-4 border-2 border-gray-300 rounded hover:border-green-500 hover:bg-green-50 transition-all"
              >
                <ClipboardList className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                <div className="font-semibold">Copy Summary</div>
                <div className="text-xs text-gray-600">Quick text summary</div>
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-between">
          <button
            onClick={() => {
              if (window.confirm('Start a new assessment? Current data will be cleared.')) {
                window.location.reload();
              }
            }}
            className="px-6 py-3 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center gap-2"
          >
            <Trash2 className="w-5 h-5" />
            New Assessment
          </button>
          
          <button
            onClick={() => setActiveTab('resources')}
            className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2"
          >
            View Resources & Guidance
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  const ResourcesTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Assessment Protocols & Documentation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Rapid Assessment Protocol (30-40 min)
              </h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-blue-50 rounded">
                  <div className="font-medium mb-1">When to Use:</div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Initial screening of many programs</li>
                    <li>Quick quality checks for consumer guidance</li>
                    <li>Determining if full assessment is warranted</li>
                    <li>Preliminary field mapping</li>
                  </ul>
                </div>
                <div className="p-3 bg-gray-50 rounded">
                  <div className="font-medium mb-1">What You Get:</div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>4-section scoring (12 points total)</li>
                    <li>Clear classification (High/Moderate/Low/Not CBE)</li>
                    <li>Red/green flag identification</li>
                    <li>Decision tree guidance</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <ClipboardList className="w-4 h-4" />
                Full Assessment Protocol (90-120 min)
              </h4>
              <div className="space-y-2 text-sm">
                <div className="p-3 bg-purple-50 rounded">
                  <div className="font-medium mb-1">When to Use:</div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Comprehensive program evaluation</li>
                    <li>Detailed quality analysis</li>
                    <li>Case study development</li>
                    <li>Accreditation-level review</li>
                  </ul>
                </div>
                <div className="p-3 bg-gray-50 rounded">
                  <div className="font-medium mb-1">What You Get:</div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>8-dimension rubric scoring (32 points)</li>
                    <li>Detailed evidence documentation</li>
                    <li>Comprehensive quality profile</li>
                    <li>Improvement recommendations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Interview Best Practices</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Before the Interview</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>Review all submitted documents thoroughly</li>
              <li>Note 2-3 specific questions based on their materials</li>
              <li>Check recording equipment if recording</li>
              <li>Have scoring rubric ready and familiar</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">During the Interview</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li><strong>Stay neutral and curious</strong> - You&apos;re learning, not auditing</li>
              <li><strong>Probe gently but persistently</strong> - &quot;Can you say more about that?&quot;</li>
              <li><strong>Ask for examples and specifics</strong> - &quot;Walk me through one...&quot;</li>
              <li><strong>Distinguish claims from evidence</strong> - &quot;How do you know that?&quot; / &quot;Can you show me?&quot;</li>
              <li><strong>Note both strengths and concerns</strong> - Be balanced</li>
              <li><strong>Listen for what&apos;s NOT said</strong> - Note gaps</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">After the Interview</h4>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>Complete scoring immediately (within 48 hours)</li>
              <li>Document evidence for each score</li>
              <li>Identify any follow-up questions needed</li>
              <li>Share preliminary findings with team for calibration</li>
            </ul>
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Key Skill:</strong> Accept marketing language gracefully, but always probe for concrete evidence. 
              &quot;Industry-aligned&quot; means nothing without specifics. &quot;Competency-based&quot; requires demonstration.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Common Pitfalls to Avoid</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-red-900">Accepting marketing language without probing</div>
                <div className="text-red-700">Always ask for specific examples and documentation</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-red-50 rounded">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-red-900">Letting credentials substitute for evidence</div>
                <div className="text-red-700">Expert instructors don&apos;t guarantee quality program design</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-red-50 rounded">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-red-900">Assuming terms mean the same thing</div>
                <div className="text-red-700">Their &quot;competency&quot; may be your &quot;learning objective&quot; - verify</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-red-50 rounded">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-red-900">Leading questions that telegraph the &quot;right answer&quot;</div>
                <div className="text-red-700">Ask open questions and let them explain their approach</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-red-50 rounded">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-red-900">Rushing through to finish on time</div>
                <div className="text-red-700">Better to go 10 minutes over than miss critical evidence</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Red Flag Recognition Guide</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Alert className="bg-red-50 border-red-200">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription>
                <strong>Critical Red Flags</strong> - If 4+ of these are present, program quality is seriously concerning:
              </AlertDescription>
            </Alert>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">Cannot articulate clear competencies</div>
                  <div className="text-red-700 text-xs mt-1">Uses vague objectives like &quot;understand AI&quot;</div>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">Assessment is primarily knowledge tests</div>
                  <div className="text-red-700 text-xs mt-1">Multiple choice quizzes dominate</div>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">Completion equals credential</div>
                  <div className="text-red-700 text-xs mt-1">No mastery requirement, just finish modules</div>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">Fixed time requirements</div>
                  <div className="text-red-700 text-xs mt-1">Cannot advance based on demonstrated competency</div>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">No external validation</div>
                  <div className="text-red-700 text-xs mt-1">Only internal quality claims</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">Vague about outcomes</div>
                  <div className="text-red-700 text-xs mt-1">No graduate performance data</div>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">Opaque credentials</div>
                  <div className="text-red-700 text-xs mt-1">Shows courses, not competencies</div>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">Defensive or evasive</div>
                  <div className="text-red-700 text-xs mt-1">Unwilling to provide examples/evidence</div>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">Competencies not public</div>
                  <div className="text-red-700 text-xs mt-1">Hidden until enrollment or &quot;proprietary&quot;</div>
                </div>
                <div className="p-3 border-l-4 border-red-500 bg-red-50">
                  <div className="font-semibold text-red-900">No improvement process</div>
                  <div className="text-red-700 text-xs mt-1">Static program, no data collection</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Green Flag Recognition Guide</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription>
                <strong>Strong Quality Indicators</strong> - If 6+ of these are present, program shows strong promise:
              </AlertDescription>
            </Alert>

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Clear, demonstrable competencies</div>
                  <div className="text-green-700 text-xs mt-1">Specific performance standards articulated</div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Authentic performance assessments</div>
                  <div className="text-green-700 text-xs mt-1">Real work products required</div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Mastery-based progression</div>
                  <div className="text-green-700 text-xs mt-1">Cannot advance without demonstrating competency</div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Named employer partners</div>
                  <div className="text-green-700 text-xs mt-1">Specific organizations actively involved</div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Outcome data collected</div>
                  <div className="text-green-700 text-xs mt-1">Tracks graduate performance systematically</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Transparent credentials</div>
                  <div className="text-green-700 text-xs mt-1">Shows specific competencies demonstrated</div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Flexible pacing</div>
                  <div className="text-green-700 text-xs mt-1">Competency-based, not time-based</div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">External evaluators</div>
                  <div className="text-green-700 text-xs mt-1">Industry experts assess student work</div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Published framework</div>
                  <div className="text-green-700 text-xs mt-1">Competencies publicly available</div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-semibold text-green-900">Self-aware about gaps</div>
                  <div className="text-green-700 text-xs mt-1">Honest about areas for improvement</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Scoring Guidelines by Dimension</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div className="border rounded-lg overflow-hidden">
              <div className="bg-gray-50 p-3 font-semibold">Competency Definition & Clarity</div>
              <div className="p-3 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-red-600 w-8">1:</span>
                  <span>Vague objectives (&quot;understand AI&quot;). No clear demonstration requirements.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 w-8">2:</span>
                  <span>Learning outcomes stated but knowledge-focused (&quot;Explain how neural networks work&quot;).</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-yellow-600 w-8">3:</span>
                  <span>Clear competency statements with action verbs and performance expectations.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-green-600 w-8">4:</span>
                  <span>Scaffolded competency hierarchy with sub-competencies and detailed criteria.</span>
                </div>
              </div>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <div className="bg-gray-50 p-3 font-semibold">Assessment Strategy & Authenticity</div>
              <div className="p-3 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-red-600 w-8">1:</span>
                  <span>Only knowledge checks (multiple choice, true/false).</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 w-8">2:</span>
                  <span>Some application tasks (guided exercises, case studies with scaffolding).</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-yellow-600 w-8">3:</span>
                  <span>Authentic performance assessment (real projects, unguided problem-solving).</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-green-600 w-8">4:</span>
                  <span>Transfer-focused + validated (novel scenarios, external expert evaluation).</span>
                </div>
              </div>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <div className="bg-gray-50 p-3 font-semibold">External Validation & Trust</div>
              <div className="p-3 space-y-2">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-red-600 w-8">1:</span>
                  <span>Internally developed only. No employer involvement.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 w-8">2:</span>
                  <span>Ad hoc expert review. Occasional employer feedback.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-yellow-600 w-8">3:</span>
                  <span>Formal validation process (advisory board 2+/year, standards aligned).</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-green-600 w-8">4:</span>
                  <span>Multi-layered validation (employer assessment, published outcomes, research).</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Follow-Up Questions Repository</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div>
              <h4 className="font-semibold mb-2">If they claim &quot;competency-based&quot;:</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>&quot;What&apos;s the difference between your program and just &apos;taking a course&apos;?&quot;</li>
                <li>&quot;Can someone complete without being competent in all areas?&quot;</li>
                <li>&quot;If someone already has a competency, can they demonstrate it and skip ahead?&quot;</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">If they claim &quot;industry-aligned&quot;:</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>&quot;Which specific employers or organizations helped design your competencies?&quot;</li>
                <li>&quot;Can you show me documentation of their involvement?&quot;</li>
                <li>&quot;How recently did you validate these competencies with employers?&quot;</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">If assessment seems weak:</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>&quot;Show me an assessment where learners must figure out which AI approach to use, not just implement a solution.&quot;</li>
                <li>&quot;How do you assess judgment, not just execution?&quot;</li>
                <li>&quot;What&apos;s the difference between passing your test and being able to do this in the workplace?&quot;</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">If outcomes are vague:</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>&quot;What percentage of graduates get jobs in AI roles specifically?&quot;</li>
                <li>&quot;How do you define &apos;career advancement&apos;?&quot;</li>
                <li>&quot;What&apos;s your methodology for collecting this data?&quot;</li>
                <li>&quot;Can you share specific employer feedback on graduate competency?&quot;</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">Framework Documentation</h4>
              <ul className="space-y-1">
                <li>• <strong>C-BEN Quality Framework:</strong> cbenetwork.org - Foundational competency-based education standards</li>
                <li>• <strong>NILOA:</strong> learningoutcomesassessment.org - Learning outcomes assessment resources</li>
                <li>• <strong>Quality Matters:</strong> qualitymatters.org - Online course quality standards</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Calibration & Training</h4>
              <ul className="space-y-1">
                <li>• Conduct practice assessments with 2+ assessors</li>
                <li>• Compare scores and discuss differences</li>
                <li>• Re-calibrate every 10 programs</li>
                <li>• Document scoring decisions and rationale</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Contact & Support</h4>
              <ul className="space-y-1">
                <li>• For questions about this assessment platform: [contact info]</li>
                <li>• For C-BEN Quality Framework support: charla@c-ben.org</li>
                <li>• For field-wide assessment coordination: [organization contact]</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7 mb-6">
            <TabsTrigger value="home">
              <Home className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger value="setup">
              <User className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Setup</span>
            </TabsTrigger>
            <TabsTrigger value={assessmentMode === 'rapid' ? 'rapid-interview' : 'full-rubric'}>
              <MessageSquare className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Interview</span>
            </TabsTrigger>
            <TabsTrigger value={assessmentMode === 'rapid' ? 'rapid-scoring' : 'full-scoring'}>
              <ClipboardList className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Scoring</span>
            </TabsTrigger>
            <TabsTrigger value="report">
              <FileText className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Report</span>
            </TabsTrigger>
            <TabsTrigger value="calibration">
              <Target className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Calibration</span>
            </TabsTrigger>
            <TabsTrigger value="resources">
              <BookOpen className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Resources</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home">
            <HomePage />
          </TabsContent>

          <TabsContent value="setup">
            <SetupTab />
          </TabsContent>

          <TabsContent value="rapid-interview">
            <RapidInterviewTab />
          </TabsContent>

          <TabsContent value="rapid-scoring">
            <RapidScoringTab />
          </TabsContent>

          <TabsContent value="full-rubric">
            <FullRubricTab />
          </TabsContent>

          <TabsContent value="full-scoring">
            <FullScoringTab />
          </TabsContent>

          <TabsContent value="report">
            <ReportTab />
          </TabsContent>

          <TabsContent value="resources">
            <ResourcesTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AssessmentInterviewPlatform;