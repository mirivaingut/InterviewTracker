import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Plus,
  Search,
  Filter,
  Briefcase,
  MapPin,
  Calendar,
  DollarSign,
  MoreVertical,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

function Applications() {
  const { t } = useTranslation();

  const applications = [
    {
      id: 1,
      company: 'TechCorp Inc.',
      position: 'Senior Frontend Developer',
      location: 'Tel Aviv',
      salary: '$120k - $150k',
      status: 'Interview Scheduled',
      appliedDate: '2024-01-10',
      nextStep: 'Technical Interview - Jan 20'
    },
    {
      id: 2,
      company: 'StartupXYZ',
      position: 'Full Stack Engineer',
      location: 'Remote',
      salary: '$90k - $120k',
      status: 'Applied',
      appliedDate: '2024-01-08',
      nextStep: 'Waiting for response'
    },
    {
      id: 3,
      company: 'BigTech Solutions',
      position: 'React Developer',
      location: 'Jerusalem',
      salary: '$100k - $130k',
      status: 'Offer Received',
      appliedDate: '2024-01-05',
      nextStep: 'Decision pending'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Applied': return 'bg-yellow-500/20 text-yellow-400';
      case 'Interview Scheduled': return 'bg-blue-500/20 text-blue-400';
      case 'Offer Received': return 'bg-green-500/20 text-green-400';
      case 'Rejected': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {t('applications.title')}
          </h1>
          <p className="text-gray-300 mt-2">
            {t('applications.subtitle')}
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>{t('applications.addNew')}</span>
        </motion.button>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={t('applications.search')}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors">
            <Filter className="w-5 h-5" />
            <span>{t('applications.filters')}</span>
          </button>
        </div>
      </motion.div>

      {/* Applications List */}
      <div className="space-y-4">
        {applications.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card hover:bg-white/15 transition-all duration-200 group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {app.position}
                    </h3>
                    <p className="text-gray-300 font-medium">{app.company}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-gray-300">
                    <MapPin className="w-4 h-4" />
                    <span>{app.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-300">
                    <DollarSign className="w-4 h-4" />
                    <span>{app.salary}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-300">
                    <Calendar className="w-4 h-4" />
                    <span>{t('applications.applied')}: {app.appliedDate}</span>
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-3">
                  <p className="text-sm text-gray-400">
                    <span className="font-medium text-white">{t('applications.nextStep')}:</span> {app.nextStep}
                  </p>
                </div>
              </div>

              <div className="ml-4 flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  title={t('applications.view')}
                >
                  <Eye className="w-4 h-4 text-gray-400" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  title={t('applications.edit')}
                >
                  <Edit className="w-4 h-4 text-gray-400" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="p-2 rounded-lg hover:bg-red-500/20 transition-colors"
                  title={t('applications.delete')}
                >
                  <Trash2 className="w-4 h-4 text-red-400" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {applications.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            {t('applications.noApplications')}
          </h3>
          <p className="text-gray-400 mb-6">
            {t('applications.startApplying')}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            {t('applications.addFirst')}
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}

export default Applications;
