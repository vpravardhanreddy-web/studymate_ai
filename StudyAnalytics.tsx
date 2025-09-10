import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  BookOpen, 
  Target,
  BarChart3,
  Calendar,
  Award,
  Activity
} from 'lucide-react';

export function StudyAnalytics() {
  const weeklyData = [
    { day: 'Mon', sessions: 3, questions: 15, hours: 2.5 },
    { day: 'Tue', sessions: 4, questions: 22, hours: 3.2 },
    { day: 'Wed', sessions: 2, questions: 8, hours: 1.8 },
    { day: 'Thu', sessions: 5, questions: 28, hours: 4.1 },
    { day: 'Fri', sessions: 3, questions: 18, hours: 2.7 },
    { day: 'Sat', sessions: 6, questions: 35, hours: 5.0 },
    { day: 'Sun', sessions: 4, questions: 21, hours: 3.5 }
  ];

  const subjects = [
    { name: 'Computer Science', sessions: 28, accuracy: 94, color: 'from-blue-500 to-cyan-500' },
    { name: 'Mathematics', sessions: 22, accuracy: 87, color: 'from-purple-500 to-pink-500' },
    { name: 'Physics', sessions: 15, accuracy: 91, color: 'from-green-500 to-emerald-500' },
    { name: 'Chemistry', sessions: 12, accuracy: 89, color: 'from-orange-500 to-red-500' }
  ];

  const achievements = [
    { title: 'Study Streak', description: '7 days in a row', icon: Award, color: 'text-yellow-600' },
    { title: 'Question Master', description: '100+ questions asked', icon: Target, color: 'text-purple-600' },
    { title: 'Document Explorer', description: '10+ documents processed', icon: BookOpen, color: 'text-blue-600' },
    { title: 'Knowledge Seeker', description: '25+ hours studied', icon: Clock, color: 'text-green-600' }
  ];

  const maxSessions = Math.max(...weeklyData.map(d => d.sessions));

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Study Analytics</h1>
        <p className="text-lg text-gray-600">
          Track your learning progress and optimize your study habits
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm text-green-600 font-medium">+12%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">347</h3>
          <p className="text-gray-600 font-medium">Total Questions</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm text-green-600 font-medium">+8%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">28.5</h3>
          <p className="text-gray-600 font-medium">Study Hours</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm text-green-600 font-medium">+3%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">94%</h3>
          <p className="text-gray-600 font-medium">Accuracy Rate</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm text-green-600 font-medium">+15%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">77</h3>
          <p className="text-gray-600 font-medium">Study Sessions</p>
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Weekly Activity</h2>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-600">This Week</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-4">
          {weeklyData.map((day, index) => (
            <div key={day.day} className="text-center">
              <div className="mb-3">
                <div 
                  className="w-full bg-gradient-to-t from-blue-500 to-purple-600 rounded-lg relative"
                  style={{ height: `${(day.sessions / maxSessions) * 120 + 20}px` }}
                >
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity">
                    {day.sessions} sessions
                  </div>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1">{day.day}</p>
              <div className="text-xs text-gray-600 space-y-1">
                <p>{day.questions} questions</p>
                <p>{day.hours}h studied</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Subject Performance</h2>
          
          <div className="space-y-6">
            {subjects.map((subject, index) => (
              <div key={subject.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{subject.name}</span>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>{subject.sessions} sessions</span>
                    <span>{subject.accuracy}% accuracy</span>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full bg-gradient-to-r ${subject.color}`}
                    style={{ width: `${subject.accuracy}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Achievements</h2>
          
          <div className="space-y-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm`}>
                    <Icon className={`w-5 h-5 ${achievement.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Study Recommendations */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 rounded-2xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">AI-Powered Study Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <h3 className="font-semibold mb-2">📈 Focus Areas</h3>
            <p className="text-sm text-blue-100">
              Spend more time on Physics concepts - your accuracy is slightly lower than other subjects
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <h3 className="font-semibold mb-2">⏰ Optimal Study Time</h3>
            <p className="text-sm text-blue-100">
              Your best performance is between 2-4 PM. Schedule challenging topics during this time
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <h3 className="font-semibold mb-2">🎯 Next Goal</h3>
            <p className="text-sm text-blue-100">
              You're 3 questions away from the "500 Questions" milestone. Keep it up!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}