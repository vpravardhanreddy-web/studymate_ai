import React from 'react';
import { 
  FileText, 
  MessageSquare, 
  Clock, 
  TrendingUp,
  BookOpen,
  Brain,
  Zap,
  Target
} from 'lucide-react';

export function Dashboard() {
  const stats = [
    { label: 'Documents Uploaded', value: '12', icon: FileText, color: 'from-blue-500 to-blue-600' },
    { label: 'Questions Asked', value: '347', icon: MessageSquare, color: 'from-purple-500 to-purple-600' },
    { label: 'Study Hours', value: '28.5', icon: Clock, color: 'from-green-500 to-green-600' },
    { label: 'Accuracy Rate', value: '94%', icon: TrendingUp, color: 'from-orange-500 to-orange-600' },
  ];

  const recentActivity = [
    { type: 'upload', title: 'Machine Learning Fundamentals.pdf', time: '2 hours ago' },
    { type: 'question', title: 'What is gradient descent?', time: '3 hours ago' },
    { type: 'upload', title: 'Database Systems Chapter 5.pdf', time: '1 day ago' },
    { type: 'question', title: 'Explain ACID properties', time: '1 day ago' },
  ];

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Understanding',
      description: 'Advanced NLP models process your PDFs to understand context and meaning',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Zap,
      title: 'Instant Answers',
      description: 'Get immediate responses to your questions with relevant citations',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Target,
      title: 'Smart Learning',
      description: 'Personalized study recommendations based on your learning patterns',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 rounded-2xl p-8 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="mb-6 lg:mb-0">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">
              Welcome back, Alex! 👋
            </h1>
            <p className="text-blue-100 text-lg">
              Ready to dive deeper into your studies? Let's make learning more efficient.
            </p>
          </div>
          <div className="flex items-center justify-center w-32 h-32 bg-white/10 rounded-full backdrop-blur-sm">
            <BookOpen className="w-16 h-16 text-white" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* System Architecture Features */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">System Architecture Highlights</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-2 h-2 rounded-full ${activity.type === 'upload' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-4 text-left bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl hover:from-blue-100 hover:to-purple-100 transition-all">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-gray-900">Upload New Document</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 text-left bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl hover:from-purple-100 hover:to-pink-100 transition-all">
              <MessageSquare className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-gray-900">Start Q&A Session</span>
            </button>
            <button className="w-full flex items-center gap-3 p-4 text-left bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl hover:from-green-100 hover:to-emerald-100 transition-all">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-900">View Study Progress</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}