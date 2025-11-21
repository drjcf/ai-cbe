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
  Home, CheckSquare, Target, TrendingUp, Calendar, Download,
  AlertCircle, CheckCircle, Clock, DollarSign, BookOpen,
  Zap, ChevronRight
} from 'lucide-react';

const QualityImprovementPlatform = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [assessmentData, setAssessmentData] = useState({
    programInfo: {
      name: '',
      assessor: '',
      date: new Date().toISOString().split('T')[0],
      pathway: ''
    },
    rapidAssessment: {
      competencyFoundations: { score: 0, notes: '' },
      assessmentApproach: { score: 0, notes: '' },
      externalValidation: { score: 0, notes: '' },
      transparency: { score: 0, notes: '' }
    },
    redFlags: [] as string[],
    greenFlags: [] as string[],
    improvementPlan: {
      q1: { priority: '', actions: [], budget: '', staffHours: '', metrics: '' },
      q2: { priority: '', actions: [], budget: '', staffHours: '', metrics: '' },
      q3: { priority: '', actions: [], budget: '', staffHours: '', metrics: '' },
      q4: { priority: '', actions: [], budget: '', staffHours: '', metrics: '' }
    }
  });

  const dimensions = [
    { id: 'competencyFoundations', name: 'Competency Foundations', maxScore: 3 },
    { id: 'assessmentApproach', name: 'Assessment Approach', maxScore: 3 },
    { id: 'externalValidation', name: 'External Validation', maxScore: 3 },
    { id: 'transparency', name: 'Transparency', maxScore: 3 }
  ];

  const redFlags = [
    'Cannot articulate clear competencies',
    'Assessment is primarily knowledge tests',
    'Completion equals credential (no mastery requirement)',
    'Fixed time requirements',
    'No external validation',
    'Vague about outcomes/no graduate data',
    'Opaque credentials',
    'Competencies not publicly available',
    'No employer involvement in design',
    'No continuous improvement process'
  ];

  const greenFlags = [
    'Clear, demonstrable competencies',
    'Authentic performance assessments',
    'Mastery-based progression',
    'Named employer partners',
    'Outcome data collected',
    'Transparent credentials',
    'Flexible pacing',
    'External evaluators',
    'Published competency framework',
    'Self-aware about gaps'
  ];

  const pathways = {
    A: {
      name: 'Pathway A: Completion-Based → Competency-Based Transformation',
      description: 'Full transformation from traditional course structure to genuine CBE',
      timeline: '12-18 months',
      investment: '$50,000 - $150,000',
      phases: [
        { name: 'Foundation Building', months: '1-4', focus: 'Competency framework & assessment design' },
        { name: 'Implementation Prep', months: '5-8', focus: 'Systems & faculty training' },
        { name: 'Pilot Launch', months: '9-12', focus: 'Test with learners, gather data' },
        { name: 'External Validation', months: '13-18', focus: 'Scale & establish trust mechanisms' }
      ]
    },
    B: {
      name: 'Pathway B: Strengthen Existing CBE Elements',
      description: 'Refine and strengthen existing competency-based components',
      timeline: '6-12 months',
      investment: '$15,000 - $50,000',
      phases: [
        { name: 'Quick Wins', months: '1-2', focus: 'Competency language, credential transparency, outcomes' },
        { name: 'Targeted Improvements', months: '3-6', focus: 'Strengthen weakest dimensions' },
        { name: 'Systematic Strengthening', months: '7-12', focus: 'Data infrastructure & validation cycle' }
      ]
    },
    C: {
      name: 'Pathway C: Strong → Exemplary',
      description: 'Become a model program and leader in the field',
      timeline: '6-12 months',
      investment: '$20,000 - $75,000',
      phases: [
        { name: 'Advanced Practices', months: '1-6', focus: 'Multi-layered validation & analytics' },
        { name: 'Innovation & Leadership', months: '7-12', focus: 'Research, thought leadership, mentoring' }
      ]
    }
  };

  const quickWins = {
    A: [
      { action: 'Leadership alignment workshop', time: '1 month', cost: '$5-15K', owner: 'Leadership team' },
      { action: 'Competency framework development', time: '2-3 months', cost: '$10-20K', owner: 'Faculty + ID' },
      { action: 'Assessment strategy design', time: '3-4 months', cost: '$5-15K', owner: 'Assessment specialist' }
    ],
    B: [
      { action: 'Competency language audit & cleanup', time: '2-4 weeks', cost: '$1-3K', owner: 'Faculty lead' },
      { action: 'Enhance credential transparency', time: '3-6 weeks', cost: '$2-5K', owner: 'Registrar + IT' },
      { action: 'Publish graduate outcomes', time: '4-6 weeks', cost: '$1-3K', owner: 'Program director' }
    ],
    C: [
      { action: 'Multi-layered external validation', time: '3-6 months', cost: '$10-25K', owner: 'Program director' },
      { action: 'Advanced learning analytics', time: '4-8 months', cost: '$15-30K', owner: 'IT + Faculty' },
      { action: 'Publish research on effectiveness', time: '6-12 months', cost: '$10-30K', owner: 'Research team' }
    ]
  };

  const updateAssessment = (dimension: string, field: string, value: string | number) => {
    setAssessmentData(prev => ({
      ...prev,
      rapidAssessment: {
        ...prev.rapidAssessment,
        [dimension]: {
          ...prev.rapidAssessment[dimension as keyof typeof prev.rapidAssessment],
          [field]: value
        }
      }
    }));
  };

  const toggleFlag = (type: string, flag: string) => {
    setAssessmentData(prev => ({
      ...prev,
      [type]: (prev[type as keyof typeof prev] as string[]).includes(flag)
        ? (prev[type as keyof typeof prev] as string[]).filter(f => f !== flag)
        : [...(prev[type as keyof typeof prev] as string[]), flag]
    }));
  };

  const calculateTotalScore = () => {
    const scores = Object.values(assessmentData.rapidAssessment);
    return scores.reduce((sum, dim) => sum + dim.score, 0);
  };

  const getClassification = (score: number) => {
    if (score >= 10) return { level: 'High Quality/Competency-Based', color: '#22c55e', action: 'Maintain & enhance' };
    if (score >= 7) return { level: 'Moderate/Mixed', color: '#eab308', action: 'Strengthen key areas' };
    if (score >= 4) return { level: 'Low Quality/Completion-Based', color: '#f59e0b', action: 'Major redesign needed' };
    return { level: 'Not Competency-Based', color: '#ef4444', action: 'Complete transformation required' };
  };

  const getRecommendedPathway = () => {
    const score = calculateTotalScore();
    const redFlagCount = assessmentData.redFlags.length;
    
    if (score <= 6 || redFlagCount >= 4) return 'A';
    if (score <= 9) return 'B';
    return 'C';
  };

  const totalScore = calculateTotalScore();
  const classification = getClassification(totalScore);
  const recommendedPathway = getRecommendedPathway();

  const radarData = dimensions.map(dim => ({
    dimension: dim.name.split(' ')[0],
    score: assessmentData.rapidAssessment[dim.id as keyof typeof assessmentData.rapidAssessment].score,
    max: dim.maxScore
  }));

  const HomePage = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-8 rounded-lg">
        <h1 className="text-3xl font-bold mb-2">AI Program Quality Improvement Platform</h1>
        <p className="text-lg opacity-90">Moving from awareness-only programs to genuine competency-based excellence</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab('assessment')}>
          <CardContent className="pt-6">
            <CheckSquare className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Rapid Assessment</h3>
            <p className="text-sm text-gray-600">30-minute quality evaluation</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab('pathways')}>
          <CardContent className="pt-6">
            <Target className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Improvement Pathways</h3>
            <p className="text-sm text-gray-600">Customized roadmaps A, B, C</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab('planning')}>
          <CardContent className="pt-6">
            <Calendar className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Action Planning</h3>
            <p className="text-sm text-gray-600">90-day & annual plans</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab('resources')}>
          <CardContent className="pt-6">
            <BookOpen className="w-12 h-12 text-orange-600 mb-4" />
            <h3 className="font-bold text-lg mb-2">Resources</h3>
            <p className="text-sm text-gray-600">Templates & support</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>About Quality Improvement</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>This platform helps AI professional development programs systematically improve quality through:</p>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Rapid Assessment
              </h4>
              <p className="text-sm text-gray-600">Quick 30-40 minute evaluation identifying current quality level and gaps</p>
            </div>

            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-600" />
                Customized Pathways
              </h4>
              <p className="text-sm text-gray-600">Three distinct improvement roadmaps based on your starting point</p>
            </div>

            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                Actionable Plans
              </h4>
              <p className="text-sm text-gray-600">Quarterly action plans with budgets, timelines, and success metrics</p>
            </div>
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Based on C-BEN Quality Framework:</strong> All assessment criteria and improvement pathways align with Competency-Based Education Network standards.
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
              <label className="block text-sm font-medium mb-1">Assessor</label>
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
              <label className="block text-sm font-medium mb-1">Date</label>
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

      <Card>
        <CardHeader>
          <CardTitle>Rapid Quality Assessment (4 Dimensions)</CardTitle>
          <p className="text-sm text-gray-600 mt-2">Score each dimension: Strong (3), Moderate (2), Weak (1)</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {dimensions.map(dim => (
            <div key={dim.id} className="border-b pb-4 last:border-b-0">
              <h4 className="font-semibold mb-3">{dim.name}</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Score (0-3)</label>
                  <select
                    className="w-full p-2 border rounded"
                    value={assessmentData.rapidAssessment[dim.id as keyof typeof assessmentData.rapidAssessment].score}
                    onChange={(e) => updateAssessment(dim.id, 'score', parseInt(e.target.value))}
                  >
                    <option value={0}>0 - Not Present</option>
                    <option value={1}>1 - Weak</option>
                    <option value={2}>2 - Moderate</option>
                    <option value={3}>3 - Strong</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Evidence & Notes</label>
                  <textarea
                    className="w-full p-2 border rounded"
                    rows={2}
                    value={assessmentData.rapidAssessment[dim.id as keyof typeof assessmentData.rapidAssessment].notes}
                    onChange={(e) => updateAssessment(dim.id, 'notes', e.target.value)}
                    placeholder="Key evidence..."
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-red-600">Red Flags</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {redFlags.map(flag => (
                <label key={flag} className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={assessmentData.redFlags.includes(flag)}
                    onChange={() => toggleFlag('redFlags', flag)}
                    className="mt-1"
                  />
                  <span className="text-sm">{flag}</span>
                </label>
              ))}
            </div>
            <div className="mt-4 p-3 bg-red-50 rounded">
              <div className="font-semibold text-red-800">Total: {assessmentData.redFlags.length}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-green-600">Green Flags</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {greenFlags.map(flag => (
                <label key={flag} className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={assessmentData.greenFlags.includes(flag)}
                    onChange={() => toggleFlag('greenFlags', flag)}
                    className="mt-1"
                  />
                  <span className="text-sm">{flag}</span>
                </label>
              ))}
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded">
              <div className="font-semibold text-green-800">Total: {assessmentData.greenFlags.length}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => setActiveTab('results')}
          className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-2"
        >
          View Results <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  const ResultsTab = () => (
    <div className="space-y-6">
      <Card className="border-4" style={{ borderColor: classification.color }}>
        <CardHeader>
          <CardTitle>Assessment Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 rounded" style={{ backgroundColor: `${classification.color}20` }}>
              <div className="text-4xl font-bold mb-2" style={{ color: classification.color }}>
                {totalScore}/12
              </div>
              <div className="text-sm font-semibold">Total Score</div>
            </div>

            <div className="text-center p-4 rounded bg-gray-50">
              <div className="text-2xl font-bold mb-2 text-gray-800">{assessmentData.redFlags.length}</div>
              <div className="text-sm font-semibold text-red-600">Red Flags</div>
            </div>

            <div className="text-center p-4 rounded bg-gray-50">
              <div className="text-2xl font-bold mb-2 text-gray-800">{assessmentData.greenFlags.length}</div>
              <div className="text-sm font-semibold text-green-600">Green Flags</div>
            </div>
          </div>

          <div className="p-4 rounded" style={{ backgroundColor: `${classification.color}10` }}>
            <div className="font-bold text-lg mb-2" style={{ color: classification.color }}>
              {classification.level}
            </div>
            <div className="text-sm text-gray-700">
              <strong>Action:</strong> {classification.action}
            </div>
          </div>

          <Alert>
            <Target className="h-4 w-4" />
            <AlertDescription>
              <strong>Recommended: Pathway {recommendedPathway}</strong>
              <div className="text-sm mt-1">{pathways[recommendedPathway].description}</div>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Scores by Dimension</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={radarData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="dimension" />
                <YAxis domain={[0, 3]} />
                <Tooltip />
                <Bar dataKey="score" fill="#8b5cf6">
                  {radarData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.score >= 2 ? '#22c55e' : entry.score === 1 ? '#eab308' : '#ef4444'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quality Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="dimension" />
                <PolarRadiusAxis domain={[0, 3]} />
                <Radar dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => {
            setAssessmentData(prev => ({
              ...prev,
              programInfo: { ...prev.programInfo, pathway: recommendedPathway }
            }));
            setActiveTab('pathways');
          }}
          className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-2"
        >
          View Pathway {recommendedPathway} <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  const PathwaysTab = () => {
    const pathway = assessmentData.programInfo.pathway || recommendedPathway;
    const selectedPathway = pathways[pathway as keyof typeof pathways];

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Select Your Improvement Pathway</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(pathways).map(([key, path]) => (
                <div
                  key={key}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    pathway === key ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                  }`}
                  onClick={() => setAssessmentData(prev => ({
                    ...prev,
                    programInfo: { ...prev.programInfo, pathway: key }
                  }))}
                >
                  <div className="font-bold text-lg mb-2">Pathway {key}</div>
                  <div className="text-sm text-gray-600 mb-3">{path.description}</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>{path.timeline}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-3 h-3" />
                      <span>{path.investment}</span>
                    </div>
                  </div>
                  {key === recommendedPathway && (
                    <div className="mt-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded inline-block">
                      Recommended
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{selectedPathway.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {selectedPathway.phases.map((phase, idx) => (
                <div key={idx} className="border-l-4 border-purple-600 pl-4 py-2">
                  <div className="font-semibold">{phase.name}</div>
                  <div className="text-sm text-gray-600">Months {phase.months}: {phase.focus}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Wins</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quickWins[pathway as keyof typeof quickWins].map((win, idx) => (
                <div key={idx} className="border rounded-lg p-4">
                  <div className="flex justify-between">
                    <div>
                      <div className="font-semibold">{win.action}</div>
                      <div className="text-sm text-gray-600">Owner: {win.owner}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-600">{win.cost}</div>
                      <div className="text-xs text-gray-600">{win.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <button
            onClick={() => setActiveTab('planning')}
            className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-2"
          >
            Create Action Plan <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  const PlanningTab = () => {
    const quarters = ['q1', 'q2', 'q3', 'q4'];
    const quarterLabels = ['Q1 (Months 1-3)', 'Q2 (Months 4-6)', 'Q3 (Months 7-9)', 'Q4 (Months 10-12)'];

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>12-Month Action Plan</CardTitle>
          </CardHeader>
        </Card>

        {quarters.map((quarter, idx) => (
          <Card key={quarter}>
            <CardHeader>
              <CardTitle>{quarterLabels[idx]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Priority Dimension</label>
                <select 
                  className="w-full p-2 border rounded"
                  value={assessmentData.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan].priority}
                  onChange={(e) => setAssessmentData(prev => ({
                    ...prev,
                    improvementPlan: {
                      ...prev.improvementPlan,
                      [quarter]: { ...prev.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan], priority: e.target.value }
                    }
                  }))}
                >
                  <option value="">Select...</option>
                  {dimensions.map(dim => (
                    <option key={dim.id} value={dim.name}>{dim.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Key Actions</label>
                <textarea
                  className="w-full p-2 border rounded text-sm"
                  rows={3}
                  placeholder="1. Action&#10;2. Action&#10;3. Action"
                  value={assessmentData.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan].actions.join('\n')}
                  onChange={(e) => setAssessmentData(prev => ({
                    ...prev,
                    improvementPlan: {
                      ...prev.improvementPlan,
                      [quarter]: { 
                        ...prev.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan], 
                        actions: e.target.value.split('\n')
                      }
                    }
                  }))}
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Budget</label>
                  <input
                    type="text"
                    className="w-full p-2 border rounded"
                    placeholder="$10,000"
                    value={assessmentData.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan].budget}
                    onChange={(e) => setAssessmentData(prev => ({
                      ...prev,
                      improvementPlan: {
                        ...prev.improvementPlan,
                        [quarter]: { ...prev.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan], budget: e.target.value }
                      }
                    }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Staff Hours</label>
                  <input
                    type="text"
                    className="w-full p-2 border rounded"
                    placeholder="120 hours"
                    value={assessmentData.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan].staffHours}
                    onChange={(e) => setAssessmentData(prev => ({
                      ...prev,
                      improvementPlan: {
                        ...prev.improvementPlan,
                        [quarter]: { ...prev.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan], staffHours: e.target.value }
                      }
                    }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Success Metrics</label>
                  <input
                    type="text"
                    className="w-full p-2 border rounded"
                    placeholder="Framework done"
                    value={assessmentData.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan].metrics}
                    onChange={(e) => setAssessmentData(prev => ({
                      ...prev,
                      improvementPlan: {
                        ...prev.improvementPlan,
                        [quarter]: { ...prev.improvementPlan[quarter as keyof typeof assessmentData.improvementPlan], metrics: e.target.value }
                      }
                    }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <div className="flex justify-end">
          <button
            onClick={() => {
              const data = {
                programInfo: assessmentData.programInfo,
                assessment: assessmentData.rapidAssessment,
                totalScore,
                classification,
                pathway: assessmentData.programInfo.pathway || recommendedPathway,
                improvementPlan: assessmentData.improvementPlan,
                redFlags: assessmentData.redFlags,
                greenFlags: assessmentData.greenFlags
              };
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `improvement-plan-${new Date().toISOString().split('T')[0]}.json`;
              a.click();
            }}
            className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Plan
          </button>
        </div>
      </div>
    );
  };

  const ResourcesTab = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Board Presentation Guide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Key Messages</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-yellow-600 mt-0.5" />
                <div><strong>Market Positioning:</strong> Quality differentiates us from low-quality courses</div>
              </li>
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-yellow-600 mt-0.5" />
                <div><strong>Employer Trust:</strong> External validation is what employers look for</div>
              </li>
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-yellow-600 mt-0.5" />
                <div><strong>Competitive Advantage:</strong> High-quality programs command premium pricing</div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Presentation Flow</h4>
            <ol className="list-decimal pl-5 space-y-2 text-sm">
              <li><strong>Current State:</strong> Present assessment results</li>
              <li><strong>The Gap:</strong> Show quality vs. where we are</li>
              <li><strong>The Pathway:</strong> Present recommended improvement plan</li>
              <li><strong>Investment:</strong> Budget and ROI projections</li>
              <li><strong>Quick Wins:</strong> 90-day achievements</li>
              <li><strong>Call to Action:</strong> Decisions needed today</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Resources</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Organizations</h4>
            <ul className="text-sm space-y-1">
              <li>• <strong>C-BEN:</strong> cbenetwork.org</li>
              <li>• <strong>NILOA:</strong> learningoutcomesassessment.org</li>
              <li>• <strong>Quality Matters:</strong> qualitymatters.org</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Funding</h4>
            <ul className="text-sm space-y-1">
              <li>• Lumina Foundation</li>
              <li>• NSF ATE</li>
              <li>• DOL Grants</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="home"><Home className="w-4 h-4 mr-2" />Home</TabsTrigger>
            <TabsTrigger value="assessment"><CheckSquare className="w-4 h-4 mr-2" />Assessment</TabsTrigger>
            <TabsTrigger value="results"><TrendingUp className="w-4 h-4 mr-2" />Results</TabsTrigger>
            <TabsTrigger value="pathways"><Target className="w-4 h-4 mr-2" />Pathways</TabsTrigger>
            <TabsTrigger value="planning"><Calendar className="w-4 h-4 mr-2" />Planning</TabsTrigger>
          </TabsList>

          <TabsContent value="home"><HomePage /></TabsContent>
          <TabsContent value="assessment"><AssessmentTab /></TabsContent>
          <TabsContent value="results"><ResultsTab /></TabsContent>
          <TabsContent value="pathways"><PathwaysTab /></TabsContent>
          <TabsContent value="planning"><PlanningTab /></TabsContent>
          <TabsContent value="resources"><ResourcesTab /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default QualityImprovementPlatform;