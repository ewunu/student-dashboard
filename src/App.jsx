import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle, TrendingUp, Users, Clock, CheckCircle, XCircle, BarChart3, Lightbulb, Activity } from 'lucide-react';

const HaloshonDashboard = () => {
  const [activeView, setActiveView] = useState('overview');
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Demo Data
  const students = [
    {
      id: 1,
      name: "Sarah Cohen",
      status: "Active",
      currentPart: 5,
      currentExercise: 67,
      totalExercises: 130,
      completionPct: 52,
      lastSession: "Today",
      daysInProgram: 28,
      targetDays: 56,
      daysStatus: "On Track",
      avgSessionMin: 22,
      totalSessions: 34,
      preScore: 38,
      postScore: null,
      mistakes: 47,
      daysInactive: 0
    },
    {
      id: 2,
      name: "David Levy",
      status: "Active",
      currentPart: 3,
      currentExercise: 34,
      totalExercises: 130,
      completionPct: 26,
      lastSession: "3 days ago",
      daysInProgram: 35,
      targetDays: 56,
      daysStatus: "3 Days Behind",
      avgSessionMin: 18,
      totalSessions: 22,
      preScore: 42,
      postScore: null,
      mistakes: 89,
      daysInactive: 3,
      alert: true
    },
    {
      id: 3,
      name: "Rachel Green",
      status: "Active",
      currentPart: 2,
      currentExercise: 18,
      totalExercises: 130,
      completionPct: 14,
      lastSession: "5 days ago",
      daysInProgram: 42,
      targetDays: 56,
      daysStatus: "5 Days Behind",
      avgSessionMin: 15,
      totalSessions: 18,
      preScore: 29,
      postScore: null,
      mistakes: 112,
      daysInactive: 5,
      alert: true
    },
    {
      id: 4,
      name: "Michael Berg",
      status: "Completed",
      currentPart: 7,
      currentExercise: 130,
      totalExercises: 130,
      completionPct: 100,
      lastSession: "Last week",
      daysInProgram: 54,
      targetDays: 56,
      daysStatus: "Completed",
      avgSessionMin: 25,
      totalSessions: 58,
      preScore: 32,
      postScore: 91,
      mistakes: 34,
      daysInactive: 0,
      feedbackReceived: true,
      reportDelivered: true
    },
    {
      id: 5,
      name: "Emma Stone",
      status: "Active",
      currentPart: 6,
      currentExercise: 98,
      totalExercises: 130,
      completionPct: 75,
      lastSession: "Today",
      daysInProgram: 38,
      targetDays: 56,
      daysStatus: "Ahead of Schedule",
      avgSessionMin: 28,
      totalSessions: 42,
      preScore: 35,
      postScore: null,
      mistakes: 22,
      daysInactive: 0
    },
    {
      id: 6,
      name: "Joshua Miller",
      status: "Active",
      currentPart: 1,
      currentExercise: 4,
      totalExercises: 130,
      completionPct: 3,
      lastSession: "Today",
      daysInProgram: 3,
      targetDays: 56,
      daysStatus: "On Track",
      avgSessionMin: 20,
      totalSessions: 3,
      preScore: 45,
      postScore: null,
      mistakes: 8,
      daysInactive: 0
    }
  ];

  // Calculate summary stats
  const activeStudents = students.filter(s => s.status === "Active").length;
  const completedStudents = students.filter(s => s.status === "Completed").length;
  const studentsOnTrack = students.filter(s => s.daysStatus.includes("On Track") || s.daysStatus.includes("Ahead")).length;
  const alertStudents = students.filter(s => s.alert).length;
  const avgCompletion = Math.round(students.reduce((acc, s) => acc + s.completionPct, 0) / students.length);
  const inactiveStudents = students.filter(s => s.daysInactive >= 2).length;

  // Part distribution data
  const partData = [
    { part: 'Part 1', students: students.filter(s => s.currentPart === 1).length },
    { part: 'Part 2', students: students.filter(s => s.currentPart === 2).length },
    { part: 'Part 3', students: students.filter(s => s.currentPart === 3).length },
    { part: 'Part 4', students: students.filter(s => s.currentPart === 4).length },
    { part: 'Part 5', students: students.filter(s => s.currentPart === 5).length },
    { part: 'Part 6', students: students.filter(s => s.currentPart === 6).length },
    { part: 'Part 7', students: students.filter(s => s.currentPart === 7).length }
  ];

  // Status data for pie chart
  const statusData = [
    { name: 'On Track', value: studentsOnTrack, color: '#10b981' },
    { name: 'Behind', value: students.filter(s => s.daysStatus.includes("Behind")).length, color: '#ef4444' },
    { name: 'Completed', value: completedStudents, color: '#3b82f6' }
  ];

  const MetricCard = ({ title, value, subtitle, icon: Icon, color, alert }) => (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-t-4 ${alert ? 'border-red-500' : `border-${color}-500`} hover:shadow-xl transition-shadow duration-300`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wide">{title}</p>
          <p className={`text-3xl font-bold mt-3 ${alert ? 'text-red-600' : `text-${color}-600`}`}>
            {value}
          </p>
          {subtitle && <p className="text-gray-400 text-sm mt-2">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`p-3 rounded-lg ${alert ? 'bg-red-100' : `bg-${color}-100`}`}>
            <Icon className={`${alert ? 'text-red-600' : `text-${color}-600`}`} size={28} />
          </div>
        )}
      </div>
    </div>
  );

  const OverviewDashboard = () => (
    <div className="space-y-6">
      {/* Key Metrics - Single Row */}
      <div className="grid grid-cols-4 gap-4">
        <MetricCard 
          title="Active Students" 
          value={activeStudents} 
          subtitle="Currently enrolled"
          icon={Users}
          color="blue"
        />
        <MetricCard 
          title="Students On Track" 
          value={`${studentsOnTrack} (${Math.round(studentsOnTrack/students.length*100)}%)`}
          subtitle="Meeting timeline"
          icon={TrendingUp}
          color="green"
        />
        <MetricCard 
          title="Inactive Students" 
          value={inactiveStudents}
          subtitle="2+ days no activity"
          icon={AlertCircle}
          color="red"
          alert={inactiveStudents > 0}
        />
        <MetricCard 
          title="Avg Completion" 
          value={`${avgCompletion}%`}
          subtitle="Program progress"
          icon={CheckCircle}
          color="blue"
        />
      </div>

      {/* Charts Row - Side by Side */}
      <div className="grid grid-cols-2 gap-6">
        {/* Student Distribution by Part */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-bold mb-4 text-gray-800">Students by Program Part</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={partData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="part" tick={{ fill: '#6b7280' }} />
              <YAxis tick={{ fill: '#6b7280' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Bar dataKey="students" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-bold mb-4 text-gray-800">Student Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Alert Section */}
      {alertStudents > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <h3 className="text-lg font-bold text-red-900">Students Requiring Attention ({alertStudents})</h3>
          </div>
          <div className="grid gap-3">
            {students.filter(s => s.alert).map(student => (
              <div key={student.id} className="bg-white rounded-lg p-4 flex justify-between items-center shadow hover:shadow-md transition-shadow duration-200">
                <div>
                  <p className="font-bold text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-600">
                    Part {student.currentPart} • Exercise {student.currentExercise} • {student.daysStatus}
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedStudent(student);
                    setActiveView('student-detail');
                  }}
                  className="px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 font-medium shadow-md hover:shadow-lg transition-all duration-200"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const StudentListView = () => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="px-6 py-5 border-b bg-gradient-to-r from-gray-50 to-white">
        <h2 className="text-2xl font-bold text-gray-800">All Students</h2>
        <p className="text-gray-600 text-sm mt-1">Complete overview of student progress</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-100 to-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Part</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exercise</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Progress</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Session</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Days Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {students.map(student => (
              <tr key={student.id} className={student.alert ? 'bg-red-50' : ''}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium">{student.name}</div>
                  <div className="text-sm text-gray-500">Day {student.daysInProgram} of {student.targetDays}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    student.status === 'Completed' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{student.currentPart} / 7</td>
                <td className="px-6 py-4 whitespace-nowrap">{student.currentExercise} / 130</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${student.completionPct}%` }}
                      />
                    </div>
                    <span className="text-sm">{student.completionPct}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{student.lastSession}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${
                    student.daysStatus.includes('Behind') ? 'text-red-600' :
                    student.daysStatus.includes('Ahead') ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {student.daysStatus}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button 
                    onClick={() => {
                      setSelectedStudent(student);
                      setActiveView('student-detail');
                    }}
                    className="text-blue-600 hover:text-blue-800 font-semibold hover:underline"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const StudentDetailView = () => {
    if (!selectedStudent) return null;
    const [exerciseFilter, setExerciseFilter] = useState('all');
    const [trendMetric, setTrendMetric] = useState('mistakes');

    // Generate detailed exercise performance data
    const generateExercisePerformance = (studentId, currentExercise) => {
      const exercises = [];
      const maxExercise = Math.min(currentExercise, 130);
      
      for (let i = 1; i <= maxExercise; i++) {
        const part = Math.ceil(i / 18.5); // Roughly 18-19 exercises per part
        const baseScore = 60 + Math.random() * 30;
        const attempts = Math.floor(1 + Math.random() * 4);
        const mistakes = Math.floor(Math.random() * attempts * 2);
        
        exercises.push({
          exerciseNum: i,
          part: part,
          score: Math.round(baseScore + (i * 0.15)), // Improvement over time
          mistakes: mistakes,
          attempts: attempts,
          avgMistakesPerAttempt: (mistakes / attempts).toFixed(2),
          completedDate: `Day ${i}`,
          duration: Math.floor(15 + Math.random() * 20)
        });
      }
      return exercises;
    };

    const allExercises = generateExercisePerformance(selectedStudent.id, selectedStudent.currentExercise);
    
    // Filter exercises based on selection and ensure ascending order
    const getFilteredExercises = () => {
      let filtered;
      if (exerciseFilter === 'all') {
        filtered = allExercises;
      } else if (exerciseFilter === 'last10') {
        filtered = allExercises.slice(-10);
      } else if (exerciseFilter === 'last20') {
        filtered = allExercises.slice(-20);
      } else {
        // Filter by part
        const partNum = parseInt(exerciseFilter.replace('part', ''));
        filtered = allExercises.filter(ex => ex.part === partNum);
      }
      
      // Always sort by exercise number in ascending order
      return filtered.sort((a, b) => a.exerciseNum - b.exerciseNum);
    };

    const filteredExercises = getFilteredExercises();

    // Calculate summary stats
    const avgScore = (filteredExercises.reduce((acc, ex) => acc + ex.score, 0) / filteredExercises.length).toFixed(1);
    const totalMistakes = filteredExercises.reduce((acc, ex) => acc + ex.mistakes, 0);
    const totalAttempts = filteredExercises.reduce((acc, ex) => acc + ex.attempts, 0);
    const avgMistakesPerAttempt = (totalMistakes / totalAttempts).toFixed(2);

    const exerciseData = [
      { exercise: 'Ex 1-10', mistakes: 12, attempts: 18 },
      { exercise: 'Ex 11-20', mistakes: 8, attempts: 15 },
      { exercise: 'Ex 21-30', mistakes: 15, attempts: 22 },
      { exercise: 'Ex 31-40', mistakes: 6, attempts: 12 },
      { exercise: 'Ex 41-50', mistakes: 9, attempts: 16 }
    ];

    return (
      <div className="space-y-6">
        <button 
          onClick={() => setActiveView('students')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200"
        >
          ← Back to Student List
        </button>

        {/* Student Header */}
        <div className="bg-gradient-to-r from-white to-blue-50 rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">{selectedStudent.name}</h2>
              <p className="text-gray-600 mt-1">
                Student ID: {selectedStudent.id} • Day {selectedStudent.daysInProgram} of {selectedStudent.targetDays}
              </p>
            </div>
            <span className={`px-3 py-1 rounded-full font-medium ${
              selectedStudent.daysStatus.includes('Behind') ? 'bg-red-100 text-red-800' :
              selectedStudent.daysStatus.includes('Ahead') ? 'bg-green-100 text-green-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {selectedStudent.daysStatus}
            </span>
          </div>
        </div>

        {/* Assessment & Screening Scores */}
        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-purple-500">
          <h3 className="text-xl font-bold mb-6 text-gray-800">Assessment Scores</h3>
          {selectedStudent.status === 'Completed' ? (
            // Completed student - show actual pre/post comparison
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              <div>
                <p className="text-gray-500 text-sm">Pre-Program Score</p>
                <p className="text-3xl font-bold text-red-600">{selectedStudent.preScore}%</p>
                <p className="text-xs text-gray-400 mt-1">Initial screening</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Post-Program Score</p>
                <p className="text-3xl font-bold text-green-600">{selectedStudent.postScore}%</p>
                <p className="text-xs text-gray-400 mt-1">Final assessment</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Improvement</p>
                <p className="text-3xl font-bold text-blue-600">+{selectedStudent.postScore - selectedStudent.preScore}%</p>
                <p className="text-xs text-gray-400 mt-1">{Math.round((selectedStudent.postScore - selectedStudent.preScore) / selectedStudent.preScore * 100)}% increase</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Report Status</p>
                <div className="flex items-center gap-2 mt-2">
                  <CheckCircle className="text-green-600" size={20} />
                  <span className="text-sm font-medium">Delivered</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  {selectedStudent.feedbackReceived ? (
                    <CheckCircle className="text-green-600" size={20} />
                  ) : (
                    <XCircle className="text-gray-400" size={20} />
                  )}
                  <span className="text-sm font-medium">
                    {selectedStudent.feedbackReceived ? 'Feedback Received' : 'Feedback Pending'}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Parts Breakdown</p>
                <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
                  <div>
                    <span className="text-gray-500">Part 1:</span>
                    <span className="font-semibold ml-1">+18%</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Part 2:</span>
                    <span className="font-semibold ml-1">+22%</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Part 3:</span>
                    <span className="font-semibold ml-1">+15%</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Part 4:</span>
                    <span className="font-semibold ml-1">+19%</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Active student - show pre-score and predicted post-score
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <div>
                  <p className="text-gray-500 text-sm">Pre-Program Score</p>
                  <p className="text-3xl font-bold text-red-600">{selectedStudent.preScore}%</p>
                  <p className="text-xs text-gray-400 mt-1">Initial screening</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Current Progress</p>
                  <p className="text-3xl font-bold text-blue-600">{selectedStudent.completionPct}%</p>
                  <p className="text-xs text-gray-400 mt-1">Program completion</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Predicted Post-Score</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {Math.min(95, Math.round(selectedStudent.preScore + (avgScore - 60) * 0.8))}%
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Based on current performance</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Expected Improvement</p>
                  <p className="text-3xl font-bold text-green-600">
                    +{Math.min(95, Math.round(selectedStudent.preScore + (avgScore - 60) * 0.8)) - selectedStudent.preScore}%
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Projected gain</p>
                </div>
              </div>
              
              {/* Pre-Screening Parts Breakdown */}
              <div className="border-t pt-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Pre-Program Screening Breakdown</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600">Part 1 Score</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {Math.round(selectedStudent.preScore - 8 + Math.random() * 6)}%
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600">Part 2 Score</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {Math.round(selectedStudent.preScore - 5 + Math.random() * 4)}%
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600">Part 3 Score</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {Math.round(selectedStudent.preScore + 2 + Math.random() * 3)}%
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600">Part 4 Score</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {Math.round(selectedStudent.preScore - 3 + Math.random() * 5)}%
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Prediction Model Info */}
              <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-start gap-2">
                  <Activity size={16} className="text-purple-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-purple-800">
                    <p className="font-semibold mb-1">Prediction Model</p>
                    <p>
                      Based on {selectedStudent.totalSessions} sessions completed with an average exercise score of {avgScore}%, 
                      the prediction model estimates a post-program score of approximately{' '}
                      <strong>{Math.min(95, Math.round(selectedStudent.preScore + (avgScore - 60) * 0.8))}%</strong>.
                      This represents a projected improvement of{' '}
                      <strong>+{Math.min(95, Math.round(selectedStudent.preScore + (avgScore - 60) * 0.8)) - selectedStudent.preScore}%</strong> from baseline.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Progress Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard 
            title="Current Part" 
            value={`${selectedStudent.currentPart} / 7`}
            subtitle={`${Math.round(selectedStudent.currentPart/7*100)}% complete`}
          />
          <MetricCard 
            title="Current Exercise" 
            value={`${selectedStudent.currentExercise} / 130`}
            subtitle={`${selectedStudent.completionPct}% complete`}
          />
          <MetricCard 
            title="Total Sessions" 
            value={selectedStudent.totalSessions}
            subtitle={`Avg ${selectedStudent.avgSessionMin} min`}
          />
          <MetricCard 
            title="Total Mistakes" 
            value={selectedStudent.mistakes}
            subtitle="Across all exercises"
          />
        </div>

        {/* Exercise Performance Summary */}
        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-500">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Exercise Performance Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={exerciseData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="exercise" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="mistakes" fill="#ef4444" name="Mistakes" />
              <Bar dataKey="attempts" fill="#3b82f6" name="Attempts" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Exercise Performance Analysis */}
        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-indigo-500">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-800">Detailed Exercise Performance</h3>
              <p className="text-sm text-gray-600 mt-1">Comprehensive analysis of student progress</p>
            </div>
            <div className="flex gap-4">
              <select
                value={exerciseFilter}
                onChange={(e) => setExerciseFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Exercises ({allExercises.length})</option>
                <option value="last10">Last 10 Exercises</option>
                <option value="last20">Last 20 Exercises</option>
                <option value="part1">Part 1 Only</option>
                <option value="part2">Part 2 Only</option>
                <option value="part3">Part 3 Only</option>
                <option value="part4">Part 4 Only</option>
                <option value="part5">Part 5 Only</option>
                <option value="part6">Part 6 Only</option>
                <option value="part7">Part 7 Only</option>
              </select>
            </div>
          </div>

          {/* Summary Stats for Filtered Selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Avg Score</p>
              <p className="text-2xl font-bold text-blue-600">{avgScore}%</p>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Total Mistakes</p>
              <p className="text-2xl font-bold text-red-600">{totalMistakes}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Total Attempts</p>
              <p className="text-2xl font-bold text-green-600">{totalAttempts}</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-sm text-gray-600">Avg Mistakes/Attempt</p>
              <p className="text-2xl font-bold text-purple-600">{avgMistakesPerAttempt}</p>
            </div>
          </div>

          {/* Trend Chart */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold">Performance Trend</h4>
              <select
                value={trendMetric}
                onChange={(e) => setTrendMetric(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="mistakes">Mistakes Trend</option>
                <option value="score">Score Trend</option>
                <option value="attempts">Attempts Trend</option>
                <option value="avgMistakes">Avg Mistakes/Attempt</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={filteredExercises}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="exerciseNum" 
                  label={{ value: 'Exercise Number', position: 'insideBottom', offset: -5 }}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                {trendMetric === 'mistakes' && (
                  <Line type="monotone" dataKey="mistakes" stroke="#ef4444" strokeWidth={2} name="Mistakes" dot={{ r: 3 }} />
                )}
                {trendMetric === 'score' && (
                  <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2} name="Score %" dot={{ r: 3 }} />
                )}
                {trendMetric === 'attempts' && (
                  <Line type="monotone" dataKey="attempts" stroke="#3b82f6" strokeWidth={2} name="Attempts" dot={{ r: 3 }} />
                )}
                {trendMetric === 'avgMistakes' && (
                  <Line type="monotone" dataKey="avgMistakesPerAttempt" stroke="#8b5cf6" strokeWidth={2} name="Avg Mistakes/Attempt" dot={{ r: 3 }} />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Detailed Exercise Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Exercise #</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Part</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Score</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Mistakes</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Attempts</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Avg Mistakes/Attempt</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Duration</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredExercises.map((exercise) => (
                  <tr key={exercise.exerciseNum} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{exercise.exerciseNum}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                        Part {exercise.part}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`font-semibold ${
                        exercise.score >= 80 ? 'text-green-600' :
                        exercise.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {exercise.score}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`font-medium ${
                        exercise.mistakes > 5 ? 'text-red-600' :
                        exercise.mistakes > 2 ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {exercise.mistakes}
                      </span>
                    </td>
                    <td className="px-4 py-3">{exercise.attempts}</td>
                    <td className="px-4 py-3">
                      <span className={`font-medium ${
                        parseFloat(exercise.avgMistakesPerAttempt) > 2 ? 'text-red-600' :
                        parseFloat(exercise.avgMistakesPerAttempt) > 1 ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {exercise.avgMistakesPerAttempt}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{exercise.duration} min</td>
                    <td className="px-4 py-3">
                      {exercise.score >= 70 ? (
                        <span className="text-green-600 flex items-center gap-1">
                          <CheckCircle size={16} /> Passed
                        </span>
                      ) : (
                        <span className="text-yellow-600 flex items-center gap-1">
                          <Clock size={16} /> Review
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Exercise Insights */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="text-blue-900" size={20} />
              <h4 className="font-semibold text-blue-900">Insights</h4>
            </div>
            <ul className="space-y-2 text-sm text-blue-800">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Best performing exercises:</strong> {
                    filteredExercises
                      .sort((a, b) => b.score - a.score)
                      .slice(0, 3)
                      .map(ex => `Ex ${ex.exerciseNum}`)
                      .join(', ')
                  }
                </span>
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Exercises needing review:</strong> {
                    filteredExercises
                      .filter(ex => ex.mistakes > 5)
                      .map(ex => `Ex ${ex.exerciseNum}`)
                      .join(', ') || 'None'
                  }
                </span>
              </li>
              <li className="flex items-start gap-2">
                {filteredExercises.length > 5 && 
                filteredExercises.slice(-5).reduce((acc, ex) => acc + ex.score, 0) / 5 >
                filteredExercises.slice(0, 5).reduce((acc, ex) => acc + ex.score, 0) / 5
                  ? <TrendingUp size={16} className="mt-0.5 flex-shrink-0 text-green-600" />
                  : <Activity size={16} className="mt-0.5 flex-shrink-0" />
                }
                <span>
                  <strong>Trend:</strong> {
                    filteredExercises.length > 5 && 
                    filteredExercises.slice(-5).reduce((acc, ex) => acc + ex.score, 0) / 5 >
                    filteredExercises.slice(0, 5).reduce((acc, ex) => acc + ex.score, 0) / 5
                      ? 'Performance improving over time'
                      : 'Performance consistent'
                  }
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-yellow-500">
          <h3 className="text-xl font-bold mb-4 text-gray-800">Recent Activity</h3>
          <div className="space-y-3">
            <div className="border-l-4 border-blue-500 pl-4 py-3 bg-blue-50 rounded-r-lg hover:bg-blue-100 transition-colors duration-200">
              <p className="font-medium">Session Completed - Part {selectedStudent.currentPart}, Exercise {selectedStudent.currentExercise}</p>
              <p className="text-sm text-gray-600">{selectedStudent.lastSession} • Duration: {selectedStudent.avgSessionMin} minutes</p>
            </div>
            {selectedStudent.currentExercise > 1 && (
              <div className="border-l-4 border-green-500 pl-4 py-3 bg-green-50 rounded-r-lg hover:bg-green-100 transition-colors duration-200">
                <p className="font-medium">Exercise {selectedStudent.currentExercise - 1} Completed</p>
                <p className="text-sm text-gray-600">2 days ago • 3 attempts, 2 mistakes</p>
              </div>
            )}
            {selectedStudent.currentPart > 1 && (
              <div className="border-l-4 border-purple-500 pl-4 py-3 bg-purple-50 rounded-r-lg hover:bg-purple-100 transition-colors duration-200">
                <p className="font-medium">Part {selectedStudent.currentPart - 1} Completed</p>
                <p className="text-sm text-gray-600">1 week ago</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header with Gradient */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Student Dashboard</h1>
              <p className="text-blue-100 mt-2 text-lg">Student Progress Tracking & Analytics</p>
            </div>
            <div className="text-right">
              <p className="text-blue-100 text-sm">Last Updated</p>
              <p className="text-white font-semibold">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white shadow-md border-b">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex gap-6">
            <button
              onClick={() => setActiveView('overview')}
              className={`py-4 px-2 border-b-2 font-medium flex items-center gap-2 ${
                activeView === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart3 size={18} /> Overview
            </button>
            <button
              onClick={() => setActiveView('students')}
              className={`py-4 px-2 border-b-2 font-medium flex items-center gap-2 ${
                activeView === 'students' || activeView === 'student-detail'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Users size={18} /> Students
            </button>
            <button
              onClick={() => setActiveView('alerts')}
              className={`py-4 px-2 border-b-2 font-medium relative flex items-center gap-2 ${
                activeView === 'alerts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <AlertCircle size={18} /> Alerts
              {alertStudents > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {alertStudents}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeView === 'overview' && <OverviewDashboard />}
        {activeView === 'students' && <StudentListView />}
        {activeView === 'student-detail' && <StudentDetailView />}
        {activeView === 'alerts' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Alert Center</h2>
            {alertStudents === 0 ? (
              <div className="text-center py-16 text-gray-500">
                <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
                  <CheckCircle size={64} className="text-green-500" />
                </div>
                <p className="text-xl font-semibold text-gray-700">No alerts at this time</p>
                <p className="text-sm mt-2">All students are on track!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {students.filter(s => s.alert).map(student => (
                  <div key={student.id} className="border-l-4 border-red-500 rounded-lg p-5 bg-gradient-to-r from-red-50 to-orange-50 shadow-md hover:shadow-lg transition-shadow duration-200">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{student.name}</h3>
                        <p className="text-sm text-gray-600">
                          Inactive for {student.daysInactive} days • {student.daysStatus}
                        </p>
                      </div>
                      <AlertCircle className="text-red-600" size={24} />
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                      <div>
                        <span className="text-gray-600">Current Progress:</span>
                        <p className="font-medium">Part {student.currentPart}, Exercise {student.currentExercise}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Completion:</span>
                        <p className="font-medium">{student.completionPct}%</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Last Session:</span>
                        <p className="font-medium">{student.lastSession}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setSelectedStudent(student);
                        setActiveView('student-detail');
                      }}
                      className="mt-4 w-full px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 font-medium shadow-md hover:shadow-lg transition-all duration-200"
                    >
                      View Full Details & Contact
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HaloshonDashboard;