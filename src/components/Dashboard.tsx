import React, { useState } from 'react';
import { 
  User, 
  FileText, 
  TrendingUp, 
  Calendar, 
  Upload, 
  Download, 
  Eye, 
  Edit, 
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  Building
} from 'lucide-react';

interface DashboardProps {
  user: any;
}

export default function Dashboard({ user }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', name: 'Overview', icon: TrendingUp },
    { id: 'applications', name: 'My Applications', icon: FileText },
    { id: 'documents', name: 'Documents', icon: Upload },
    { id: 'profile', name: 'Profile', icon: User }
  ];

  // Mock data
  const stats = [
    { label: 'Active Applications', value: '12', icon: FileText, color: 'bg-blue-500' },
    { label: 'Pending Review', value: '8', icon: Clock, color: 'bg-yellow-500' },
    { label: 'Approved', value: '3', icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Total Bids', value: '₹ 2.4 Cr', icon: DollarSign, color: 'bg-purple-500' }
  ];

  const applications = [
    {
      id: 1,
      title: 'Construction of Multi-Story Building Complex',
      organization: 'Mumbai Metropolitan Region Development Authority',
      bidAmount: '₹ 24,50,000',
      status: 'pending',
      submittedDate: '2025-01-15',
      deadline: '2025-02-15'
    },
    {
      id: 2,
      title: 'IT Infrastructure Upgrade Project',
      organization: 'Karnataka State Electronics Development Corporation',
      bidAmount: '₹ 14,75,000',
      status: 'approved',
      submittedDate: '2025-01-12',
      deadline: '2025-02-28'
    },
    {
      id: 3,
      title: 'IT Infrastructure  Project',
      organization: 'Bihar State Electronics Development Corporation',
      bidAmount: '₹ 12,75,000',
      status: 'approved',
      submittedDate: '2025-01-12',
      deadline: '2025-02-28'
    },
    {
      id: 4,
      title: 'Medical Equipment Procurement',
      organization: 'Delhi Health Services',
      bidAmount: '₹ 8,25,000',
      status: 'rejected',
      submittedDate: '2025-01-08',
      deadline: '2025-02-20'
    }
  ];

  const documents = [
    { name: 'Company Registration Certificate', type: 'PDF', size: '2.4 MB', uploaded: '2025-01-10' },
    { name: 'GST Registration', type: 'PDF', size: '1.8 MB', uploaded: '2025-01-10' },
    { name: 'PAN Card', type: 'PDF', size: '0.5 MB', uploaded: '2025-01-10' },
    { name: 'Aadhaar Card', type: 'PDF', size: '0.6 MB', uploaded: '2025-01-10' },
    { name: 'Bank Statement', type: 'PDF', size: '3.2 MB', uploaded: '2025-01-09' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your tenders, track applications, and grow your business.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Dashboard Overview</h2>
                
                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Applications</h3>
                    <div className="space-y-4">
                      {applications.slice(0, 3).map((app) => (
                        <div key={app.id} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-gray-900 line-clamp-1">{app.title}</h4>
                            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                              {getStatusIcon(app.status)}
                              <span className="ml-1 capitalize">{app.status}</span>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{app.organization}</p>
                          <div className="flex justify-between text-sm">
                            <span className="text-green-600 font-medium">{app.bidAmount}</span>
                            <span className="text-gray-500">Due: {app.deadline}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <button className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors">
                        <FileText className="w-6 h-6 mx-auto mb-2" />
                        <span className="text-sm font-medium">New Application</span>
                      </button>
                      <button className="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition-colors">
                        <Upload className="w-6 h-6 mx-auto mb-2" />
                        <span className="text-sm font-medium">Upload Document</span>
                      </button>
                      <button className="bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700 transition-colors">
                        <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                        <span className="text-sm font-medium">View Analytics</span>
                      </button>
                      <button className="bg-orange-600 text-white p-4 rounded-lg hover:bg-orange-700 transition-colors">
                        <Calendar className="w-6 h-6 mx-auto mb-2" />
                        <span className="text-sm font-medium">Set Alerts</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">My Applications</h2>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    New Application
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Tender Details
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Bid Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Deadline
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {applications.map((app) => (
                        <tr key={app.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900 line-clamp-2">
                                {app.title}
                              </div>
                              <div className="text-sm text-gray-500">{app.organization}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm font-medium text-green-600">{app.bidAmount}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                              {getStatusIcon(app.status)}
                              <span className="ml-1 capitalize">{app.status}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {app.deadline}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button className="text-blue-600 hover:text-blue-800">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="text-gray-600 hover:text-gray-800">
                                <Edit className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Document Management</h2>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Document
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {documents.map((doc, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <FileText className="w-8 h-8 text-blue-600" />
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                          {doc.type}
                        </span>
                      </div>
                      <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
                        {doc.name}
                      </h3>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>Size: {doc.size}</p>
                        <p>Uploaded: {doc.uploaded}</p>
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <button className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded hover:bg-blue-700 transition-colors flex items-center justify-center">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </button>
                        <button className="flex-1 bg-gray-200 text-gray-700 text-sm py-2 px-3 rounded hover:bg-gray-300 transition-colors flex items-center justify-center">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Settings</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                          <input
                            type="text"
                            value={user.name}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <input
                            type="email"
                            value={user.email}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                          <input
                            type="tel"
                            placeholder="+91 98765 43210"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                          <input
                            type="text"
                            value={user.company}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                      <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
                        Update Profile
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Account Status</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Email Verified</span>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">KYC Status</span>
                          {user.isKycVerified ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-yellow-500" />
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Two-Factor Auth</span>
                          <AlertCircle className="w-5 h-5 text-yellow-500" />
                        </div>
                      </div>
                      
                      {!user.isKycVerified && (
                        <button className="w-full mt-4 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                          Complete KYC
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}