import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  TrendingUp,
  Briefcase,
  Calendar,
  CheckCircle,
  Clock,
  Target,
  Zap,
  Code2
} from 'lucide-react';

function Dashboard() {
  const { t } = useTranslation();

  const stats = [
    {
      icon: Briefcase,
      label: t('dashboard.stats.applications'),
      value: '12',
      change: '+3',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Calendar,
      label: t('dashboard.stats.interviews'),
      value: '8',
      change: '+2',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: CheckCircle,
      label: t('dashboard.stats.offers'),
      value: '2',
      change: '+1',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Clock,
      label: t('dashboard.stats.pending'),
      value: '5',
      change: '-1',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const recentActivities = [
    { type: 'interview', company: 'TechCorp', date: '2024-01-15', status: 'completed' },
    { type: 'application', company: 'StartupXYZ', date: '2024-01-14', status: 'pending' },
    { type: 'offer', company: 'BigTech', date: '2024-01-13', status: 'accepted' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block mb-4"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
            <Code2 className="w-8 h-8 text-white" />
          </div>
        </motion.div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
          {t('dashboard.welcome')}
        </h1>
        <p className="text-gray-300 text-lg">
          {t('dashboard.subtitle')}
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="card group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center group-hover:animate-bounce-gentle`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    {stat.change}
                  </p>
                </div>
              </div>
              <h3 className="text-gray-300 font-medium">{stat.label}</h3>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-blue-400" />
            <h2 className="text-xl font-semibold text-white">{t('dashboard.recentActivity')}</h2>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.status === 'completed' ? 'bg-green-500/20' :
                    activity.status === 'pending' ? 'bg-yellow-500/20' : 'bg-blue-500/20'
                  }`}>
                    {activity.type === 'interview' && <Calendar className="w-4 h-4 text-green-400" />}
                    {activity.type === 'application' && <Briefcase className="w-4 h-4 text-yellow-400" />}
                    {activity.type === 'offer' && <CheckCircle className="w-4 h-4 text-blue-400" />}
                  </div>
                  <div>
                    <p className="text-white font-medium">{activity.company}</p>
                    <p className="text-gray-400 text-sm">{activity.date}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  activity.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                  activity.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {activity.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <Zap className="w-6 h-6 text-yellow-400" />
            <h2 className="text-xl font-semibold text-white">{t('dashboard.quickActions')}</h2>
          </div>
          <div className="grid grid-cols-1 gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full text-left flex items-center space-x-3"
            >
              <Briefcase className="w-5 h-5" />
              <span>{t('dashboard.addApplication')}</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-purple-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl w-full text-left flex items-center space-x-3"
            >
              <Calendar className="w-5 h-5" />
              <span>{t('dashboard.scheduleInterview')}</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl w-full text-left flex items-center space-x-3"
            >
              <Target className="w-5 h-5" />
              <span>{t('dashboard.viewGoals')}</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;
