import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Calendar, Building, DollarSign, Clock, Eye, ChevronDown, SlidersHorizontal } from 'lucide-react';

interface TendersPageProps {
  user: any;
  onPageChange: (page: string) => void;
  onViewTender: (tenderId: string) => void;
}

export default function TendersPage({ user, onPageChange, onViewTender }: TendersPageProps) {
  const [tenders, setTenders] = useState([]);
  const [filteredTenders, setFilteredTenders] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [minValue, setMinValue] = useState('');
  const [maxValue, setMaxValue] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'construction', name: 'Construction & Infrastructure' },
    { id: 'it', name: 'IT & Software Services' },
    { id: 'healthcare', name: 'Healthcare & Medical' },
    { id: 'education', name: 'Education & Training' },
    { id: 'transport', name: 'Transport & Logistics' },
    { id: 'energy', name: 'Energy & Power' },
    { id: 'agriculture', name: 'Agriculture & Food' }
  ];

  const states = [
    { id: 'all', name: 'All States' },
    { id: 'maharashtra', name: 'Maharashtra' },
    { id: 'karnataka', name: 'Karnataka' },
    { id: 'delhi', name: 'Delhi' },
    { id: 'gujarat', name: 'Gujarat' },
    { id: 'tamil-nadu', name: 'Tamil Nadu' },
    { id: 'rajasthan', name: 'Rajasthan' },
    { id: 'uttar-pradesh', name: 'Uttar Pradesh' }
  ];

  // Mock tender data
  const mockTenders = [
    {
      id: 1,
      title: 'Construction of Multi-Story Residential Complex - Phase II',
      organization: 'Mumbai Metropolitan Region Development Authority',
      category: 'construction',
      value: 250000000,
      currency: '₹',
      deadline: '2025-02-15',
      publishDate: '2025-01-10',
      location: 'Mumbai, Maharashtra',
      state: 'maharashtra',
      description: 'Construction and development of residential complex with modern amenities including parking, gardens, and community facilities.',
      status: 'active',
      documents: ['Technical Specifications', 'Financial Proposal', 'EMD Details']
    },
    {
      id: 2,
      title: 'Supply and Installation of IT Infrastructure for Government Offices',
      organization: 'Karnataka State Electronics Development Corporation',
      category: 'it',
      value: 15000000,
      currency: '₹',
      deadline: '2025-02-28',
      publishDate: '2025-01-12',
      location: 'Bangalore, Karnataka',
      state: 'karnataka',
      description: 'Complete IT infrastructure setup including servers, networking equipment, and software installation.',
      status: 'active',
      documents: ['Technical Requirements', 'Compliance Certificate', 'Warranty Terms']
    },
    {
      id: 3,
      title: 'Medical Equipment Procurement for District Hospital',
      organization: 'Delhi Health Services',
      category: 'healthcare',
      value: 8500000,
      currency: '₹',
      deadline: '2025-02-20',
      publishDate: '2025-01-08',
      location: 'New Delhi',
      state: 'delhi',
      description: 'Procurement of advanced medical equipment including MRI, CT scan, and other diagnostic machines.',
      status: 'active',
      documents: ['Equipment Specifications', 'Installation Manual', 'Service Agreement']
    },
    {
      id: 4,
      title: 'Road Development and Maintenance Project',
      organization: 'Gujarat State Road Development Corporation',
      category: 'construction',
      value: 45000000,
      currency: '₹',
      deadline: '2025-03-10',
      publishDate: '2025-01-15',
      location: 'Ahmedabad, Gujarat',
      state: 'gujarat',
      description: 'Development and maintenance of state highways with modern road safety features.',
      status: 'active',
      documents: ['Engineering Drawings', 'Quality Standards', 'Environmental Clearance']
    },
    {
      id: 5,
      title: 'Educational Technology Implementation in Schools',
      organization: 'Tamil Nadu School Education Department',
      category: 'education',
      value: 12000000,
      currency: '₹',
      deadline: '2025-02-25',
      publishDate: '2025-01-05',
      location: 'Chennai, Tamil Nadu',
      state: 'tamil-nadu',
      description: 'Implementation of digital learning platforms and smart classroom technologies.',
      status: 'active',
      documents: ['System Requirements', 'Training Manual', 'Support Terms']
    }
  ];

  useEffect(() => {
    setTenders(mockTenders);
    setFilteredTenders(mockTenders);
  }, []);

  useEffect(() => {
    let filtered = tenders.filter(tender => {
      const matchesSearch = searchQuery === '' || 
        tender.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tender.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tender.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || tender.category === selectedCategory;
      const matchesState = selectedState === 'all' || tender.state === selectedState;
      
      const matchesMinValue = minValue === '' || tender.value >= parseFloat(minValue) * 100000;
      const matchesMaxValue = maxValue === '' || tender.value <= parseFloat(maxValue) * 100000;
      
      return matchesSearch && matchesCategory && matchesState && matchesMinValue && matchesMaxValue;
    });

    setFilteredTenders(filtered);
  }, [searchQuery, selectedCategory, selectedState, minValue, maxValue, tenders]);

  const formatCurrency = (amount) => {
    if (amount >= 10000000) {
      return `${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) {
      return `${(amount / 100000).toFixed(1)} L`;
    } else {
      return amount.toLocaleString();
    }
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const timeDiff = deadlineDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysDiff;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Active Tenders</h1>
              <p className="text-slate-600">Showing {filteredTenders.length} of {tenders.length} tenders</p>
            </div>
            
            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 min-w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search tenders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent shadow-sm"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors font-medium"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
              </button>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-slate-50 rounded-xl border border-slate-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">State</label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  >
                    {states.map((state) => (
                      <option key={state.id} value={state.id}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Min Value (₹ Lakhs)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={minValue}
                    onChange={(e) => setMinValue(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Max Value (₹ Lakhs)</label>
                  <input
                    type="number"
                    placeholder="1000"
                    value={maxValue}
                    onChange={(e) => setMaxValue(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setSelectedState('all');
                      setMinValue('');
                      setMaxValue('');
                    }}
                    className="w-full px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors font-medium"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tenders List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {filteredTenders.map((tender) => {
            const daysLeft = getDaysLeft(tender.deadline);
            return (
              <div key={tender.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all duration-200">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1 mb-4 lg:mb-0">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">
                            {tender.title}
                          </h3>
                          <div className="flex items-center text-sm text-slate-600 mb-2">
                            <Building className="w-4 h-4 mr-2" />
                            {tender.organization}
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                          daysLeft <= 3 ? 'bg-red-100 text-red-800' :
                          daysLeft <= 7 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}
                        </div>
                      </div>
                      
                      <p className="text-slate-600 mb-4 line-clamp-2">
                        {tender.description}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center text-slate-600">
                          <DollarSign className="w-4 h-4 mr-2 text-green-600" />
                          <span className="font-semibold text-green-600">
                            {tender.currency} {formatCurrency(tender.value)}
                          </span>
                        </div>
                        <div className="flex items-center text-slate-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          {tender.location}
                        </div>
                        <div className="flex items-center text-slate-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          Deadline: {new Date(tender.deadline).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="lg:ml-6 flex flex-col space-y-3 lg:min-w-48">
                      <button 
                        onClick={() => onViewTender(tender.id.toString())}
                        className="flex items-center justify-center px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors font-semibold"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </button>
                      {user && (
                        <button className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-semibold">
                          Apply Now
                        </button>
                      )}
                      {!user && (
                        <button 
                          onClick={() => onPageChange('login')}
                          className="px-6 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 transition-colors font-semibold"
                        >
                          Login to Apply
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {/* Documents */}
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-sm text-slate-600 mr-2 font-medium">Documents:</span>
                      {tender.documents.map((doc, index) => (
                        <span key={index} className="inline-flex items-center px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full font-medium">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTenders.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 text-6xl mb-4">📋</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No tenders found</h3>
            <p className="text-slate-600">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}