import React, { useState } from 'react';
import {
  FiSearch,
  FiBriefcase,
  FiCalendar,
  FiUsers,
  FiTrendingUp,
  FiPlus,
  FiMenu,
  FiX,
  FiHome,
  FiCheck,
  FiXCircle
} from "react-icons/fi";


const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [draggedCard, setDraggedCard] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  // ✅ Add Job States
  const [showForm, setShowForm] = useState(false);
  const [newJob, setNewJob] = useState({
    company: '',
    role: '',
    dateApplied: '',
    salary: '',
    status: 'applied'
  });

  const [jobs, setJobs] = useState([
    {
      id: 1,
      company: 'Google',
      role: 'Frontend Developer',
      dateApplied: '2024-01-15',
      status: 'applied',
      salary: '$120k-150k'
    },
    {
      id: 2,
      company: 'Microsoft',
      role: 'React Developer',
      dateApplied: '2024-01-12',
      status: 'interviewing',
      salary: '$110k-140k'
    },
    {
      id: 3,
      company: 'Netflix',
      role: 'Full Stack Developer',
      dateApplied: '2024-01-10',
      status: 'offer',
      salary: '$130k-160k'
    },
    {
      id: 4,
      company: 'Apple',
      role: 'iOS Developer',
      dateApplied: '2024-01-08',
      status: 'rejected',
      salary: '$125k-155k'
    },
    {
      id: 5,
      company: 'Facebook',
      role: 'Software Engineer',
      dateApplied: '2024-01-20',
      status: 'applied',
      salary: '$115k-145k'
    },
    {
      id: 6,
      company: 'Amazon',
      role: 'Frontend Engineer',
      dateApplied: '2024-01-18',
      status: 'interviewing',
      salary: '$105k-135k'
    }
  ]);

  const columns = {
    applied: { title: 'Applied', color: 'bg-blue-500', icon: FiBriefcase },
    interviewing: { title: 'Interviewing', color: 'bg-yellow-500', icon: FiUsers },
    offer: { title: 'Offer', color: 'bg-green-500', icon: FiCheck },
    rejected: { title: 'Rejected', color: 'bg-red-500', icon: FiXCircle }
  };

  const filteredJobs = jobs.filter(job =>
    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getJobsByStatus = (status) => {
    return filteredJobs.filter(job => job.status === status);
  };

  const handleDragStart = (e, job) => {
    setDraggedCard(job);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, columnStatus) => {
    e.preventDefault();
    setDragOverColumn(columnStatus);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e, newStatus) => {
    e.preventDefault();
    if (draggedCard && draggedCard.status !== newStatus) {
      setJobs(prevJobs =>
        prevJobs.map(job =>
          job.id === draggedCard.id ? { ...job, status: newStatus } : job
        )
      );
    }
    setDraggedCard(null);
    setDragOverColumn(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      applied: 'bg-blue-100 text-blue-800',
      interviewing: 'bg-yellow-100 text-yellow-800',
      offer: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return colors[status];
  };

  const JobCard = ({ job }) => (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, job)}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-all duration-200 hover:border-gray-300"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center">
          <FiHome className="text-gray-400 mr-2" size={16} />
          <h3 className="font-semibold text-gray-900 text-sm">{job.company}</h3>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
          {columns[job.status].title}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-3 font-medium">{job.role}</p>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center">
          <FiCalendar className="mr-1" size={12} />
          {formatDate(job.dateApplied)}
        </div>
        <div className="text-gray-700 font-medium">{job.salary}</div>
      </div>
    </div>
  );

  const stats = {
    total: jobs.length,
    applied: jobs.filter(j => j.status === 'applied').length,
    interviewing: jobs.filter(j => j.status === 'interviewing').length,
    offers: jobs.filter(j => j.status === 'offer').length
  };

  // ✅ Add Job Handler
  const handleAddJob = () => {
    if (!newJob.company || !newJob.role || !newJob.dateApplied) return;
    const jobToAdd = { ...newJob, id: Date.now() };
    setJobs([...jobs, jobToAdd]);
    setNewJob({ company: '', role: '', dateApplied: '', salary: '', status: 'applied' });
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ✅ Add Job Modal */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-40">
          <div className="bg-white rounded-lg p-6 w-11/12 max-w-md">
            <h3 className="text-lg font-bold mb-4">Add New Job</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Company"
                value={newJob.company}
                onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Role"
                value={newJob.role}
                onChange={(e) => setNewJob({ ...newJob, role: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="date"
                value={newJob.dateApplied}
                onChange={(e) => setNewJob({ ...newJob, dateApplied: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Salary (optional)"
                value={newJob.salary}
                onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <select
                value={newJob.status}
                onChange={(e) => setNewJob({ ...newJob, status: e.target.value })}
                className="w-full border p-2 rounded"
              >
                <option value="applied">Applied</option>
                <option value="interviewing">Interviewing</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="flex justify-end mt-4 space-x-2">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 border rounded">Cancel</button>
              <button onClick={handleAddJob} className="px-4 py-2 bg-blue-600 text-white rounded">Add</button>
            </div>
          </div>
        </div>
      )}

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full bg-white shadow-lg transform transition-transform duration-300 z-30 w-64 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FiBriefcase className="text-blue-600 mr-3" size={24} />
              <h1 className="text-xl font-bold text-gray-900">JobTracker</h1>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <FiX size={20} />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Applications</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                </div>
                <FiBriefcase className="text-blue-600" size={24} />
              </div>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Interviews</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.interviewing}</p>
                </div>
                <FiUsers className="text-yellow-600" size={24} />
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Offers</p>
                  <p className="text-2xl font-bold text-green-600">{stats.offers}</p>
                </div>
                <FiTrendingUp className="text-green-600" size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden text-gray-500 hover:text-gray-700 mr-3"
                >
                  <FiMenu size={20} />
                </button>
                <h2 className="text-2xl font-bold text-gray-900">Job Applications</h2>
              </div>

              <div className="flex items-center space-x-4">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search applications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-64"
                  />
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center"
                >
                  <FiPlus className="mr-2" size={16} />
                  Add Job
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {Object.entries(columns).map(([status, config]) => {
              const jobsInColumn = getJobsByStatus(status);
              const IconComponent = config.icon;

              return (
                <div key={status} className="bg-gray-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full ${config.color} mr-2`}></div>
                      <h3 className="font-semibold text-gray-700 flex items-center">
                        <IconComponent className="mr-2" size={16} />
                        {config.title}
                      </h3>
                    </div>
                    <span className="bg-white text-gray-600 text-xs px-2 py-1 rounded-full font-medium">
                      {jobsInColumn.length}
                    </span>
                  </div>

                  <div
                    onDragOver={(e) => handleDragOver(e, status)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, status)}
                    className={`min-h-96 transition-colors duration-200 rounded-lg p-2 ${dragOverColumn === status ? 'bg-blue-100' : ''}`}
                  >
                    {jobsInColumn.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}

                    {jobsInColumn.length === 0 && (
                      <div className="flex items-center justify-center h-32 text-gray-400 border-2 border-dashed border-gray-300 rounded-lg">
                        <div className="text-center">
                          <IconComponent size={24} className="mx-auto mb-2" />
                          <p className="text-sm">No applications</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
