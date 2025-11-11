import React, { useState, useEffect } from 'react';
import { 
  Download, 
  FileText, 
  Calendar, 
  MapPin, 
  Building, 
  DollarSign, 
  Clock, 
  Users, 
  Shield,
  Upload,
  Send,
  AlertCircle,
  CheckCircle,
  Video,
  Eye,
  Lock
} from 'lucide-react';

interface TenderDetailsProps {
  tenderId: string;
  user: any;
  onBack: () => void;
  onJoinAuction: (auctionLink: string) => void;
}

export default function TenderDetails({ tenderId, user, onBack, onJoinAuction }: TenderDetailsProps) {
  const [tender, setTender] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('details');
  const [formData, setFormData] = useState({});
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('');

  // Mock tender data - in real app, fetch from API
  useEffect(() => {
    const mockTender = {
      id: tenderId,
      title: 'Construction of Multi-Story Residential Complex - Phase II',
      organization: 'Mumbai Metropolitan Region Development Authority',
      category: 'construction',
      value: 250000000,
      currency: '₹',
      deadline: '2025-02-15',
      auctionDate: '2025-02-20',
      auctionTime: '10:00 AM',
      publishDate: '2025-01-10',
      location: 'Mumbai, Maharashtra',
      description: 'Construction and development of residential complex with modern amenities including parking, gardens, and community facilities. The project involves construction of 200 residential units across 4 blocks with complete infrastructure development.',
      status: 'active',
      documents: [
        { name: 'Technical Specifications', type: 'PDF', size: '2.4 MB', watermarked: true },
        { name: 'Financial Proposal Template', type: 'PDF', size: '1.8 MB', watermarked: true },
        { name: 'EMD Details', type: 'PDF', size: '0.5 MB', watermarked: true },
        { name: 'Site Plan', type: 'PDF', size: '3.2 MB', watermarked: true }
      ],
      requirements: [
        'Valid contractor license',
        'Minimum 5 years experience in similar projects',
        'Financial capacity of ₹50 Cr',
        'ISO 9001:2015 certification',
        'Environmental clearance capability'
      ],
      formFields: [
        { id: 'companyName', label: 'Company Name', type: 'text', required: true },
        { id: 'experience', label: 'Years of Experience', type: 'number', required: true },
        { id: 'previousProjects', label: 'Previous Similar Projects', type: 'textarea', required: true },
        { id: 'proposedAmount', label: 'Proposed Amount (₹)', type: 'number', required: true },
        { id: 'completionTime', label: 'Completion Time (Months)', type: 'number', required: true },
        { id: 'teamSize', label: 'Proposed Team Size', type: 'number', required: true }
      ],
      eligibleForAuction: user?.isKycVerified && hasSubmitted,
      auctionLink: 'https://zoom.us/j/123456789?pwd=abcd1234'
    };
    setTender(mockTender);
  }, [tenderId, user, hasSubmitted]);

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const handleSubmitTender = () => {
    // Validate form
    const requiredFields = tender.formFields.filter((field: any) => field.required);
    const missingFields = requiredFields.filter((field: any) => !formData[field.id]);
    
    if (missingFields.length > 0) {
      setSubmissionStatus('Please fill all required fields');
      return;
    }

    if (uploadedFiles.length === 0) {
      setSubmissionStatus('Please upload at least one supporting document');
      return;
    }

    // Mock submission
    setHasSubmitted(true);
    setSubmissionStatus('Tender submitted successfully! You will receive a confirmation email shortly.');
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) {
      return `${(amount / 100000).toFixed(1)} L`;
    } else {
      return amount.toLocaleString();
    }
  };

  const getDaysLeft = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const timeDiff = deadlineDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysDiff;
  };

  if (!tender) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading tender details...</p>
        </div>
      </div>
    );
  }

  const daysLeft = getDaysLeft(tender.deadline);
  const tabs = [
    { id: 'details', name: 'Details', icon: FileText },
    { id: 'documents', name: 'Documents', icon: Download },
    { id: 'application', name: 'Application', icon: Send },
    { id: 'auction', name: 'Live Auction', icon: Video }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="text-blue-600 hover:text-blue-800 mb-4 flex items-center"
          >
            ← Back to Tenders
          </button>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1 mb-4 lg:mb-0">
                <h1 className="text-2xl font-bold text-gray-900 mb-3">{tender.title}</h1>
                <div className="flex items-center text-gray-600 mb-2">
                  <Building className="w-5 h-5 mr-2" />
                  {tender.organization}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="w-4 h-4 mr-2 text-green-600" />
                    <span className="font-semibold text-green-600">
                      {tender.currency} {formatCurrency(tender.value)}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    {tender.location}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    Deadline: {new Date(tender.deadline).toLocaleDateString()}
                  </div>
                </div>
              </div>
              
              <div className="lg:ml-6 flex flex-col space-y-3">
                <div className={`px-4 py-2 rounded-full text-sm font-medium text-center ${
                  daysLeft <= 3 ? 'bg-red-100 text-red-800' :
                  daysLeft <= 7 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}
                </div>
                
                {hasSubmitted && (
                  <div className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium text-center">
                    <CheckCircle className="w-4 h-4 inline mr-1" />
                    Submitted
                  </div>
                )}
              </div>
            </div>
          </div>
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
            {activeTab === 'details' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Description</h3>
                  <p className="text-gray-700 leading-relaxed">{tender.description}</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
                  <ul className="space-y-2">
                    {tender.requirements.map((req: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Auction Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center text-blue-800">
                      <Calendar className="w-4 h-4 mr-2" />
                      Auction Date: {new Date(tender.auctionDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-blue-800">
                      <Clock className="w-4 h-4 mr-2" />
                      Time: {tender.auctionTime}
                    </div>
                  </div>
                  <p className="text-blue-700 text-sm mt-2">
                    Only verified users who have submitted their tender application will be eligible to participate in the live auction.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Tender Documents</h3>
                {!user ? (
                  <div className="text-center py-8">
                    <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Login Required</h4>
                    <p className="text-gray-600">Please login to view and download tender documents</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tender.documents.map((doc: any, index: number) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <FileText className="w-8 h-8 text-red-600" />
                          <div className="flex items-center space-x-2">
                            {doc.watermarked && (
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                Watermarked
                              </span>
                            )}
                            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                              {doc.type}
                            </span>
                          </div>
                        </div>
                        <h4 className="font-medium text-gray-900 mb-2">{doc.name}</h4>
                        <p className="text-sm text-gray-600 mb-4">Size: {doc.size}</p>
                        <div className="flex space-x-2">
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
                )}
              </div>
            )}

            {activeTab === 'application' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Submit Tender Application</h3>
                
                {!user ? (
                  <div className="text-center py-8">
                    <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Login Required</h4>
                    <p className="text-gray-600">Please login and complete KYC verification to submit tender applications</p>
                  </div>
                ) : !user.isKycVerified ? (
                  <div className="text-center py-8">
                    <Shield className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">KYC Verification Required</h4>
                    <p className="text-gray-600 mb-4">Complete your KYC verification to submit tender applications</p>
                    <button className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition-colors">
                      Complete KYC
                    </button>
                  </div>
                ) : hasSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Application Submitted</h4>
                    <p className="text-gray-600 mb-4">Your tender application has been submitted successfully. You will receive a confirmation email shortly.</p>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <p className="text-green-800 text-sm">
                        You are now eligible to participate in the live auction scheduled for {new Date(tender.auctionDate).toLocaleDateString()} at {tender.auctionTime}.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Application Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {tender.formFields.map((field: any) => (
                        <div key={field.id} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {field.label}
                            {field.required && <span className="text-red-500 ml-1">*</span>}
                          </label>
                          {field.type === 'textarea' ? (
                            <textarea
                              rows={4}
                              value={formData[field.id] || ''}
                              onChange={(e) => handleInputChange(field.id, e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder={`Enter ${field.label.toLowerCase()}`}
                            />
                          ) : (
                            <input
                              type={field.type}
                              value={formData[field.id] || ''}
                              onChange={(e) => handleInputChange(field.id, e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder={`Enter ${field.label.toLowerCase()}`}
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* File Upload */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Supporting Documents <span className="text-red-500">*</span>
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600 mb-2">Upload your supporting documents</p>
                        <input
                          type="file"
                          multiple
                          accept=".pdf,.doc,.docx,.jpg,.png"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="file-upload"
                        />
                        <label
                          htmlFor="file-upload"
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                          Choose Files
                        </label>
                      </div>
                      
                      {uploadedFiles.length > 0 && (
                        <div className="mt-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Uploaded Files:</h4>
                          <ul className="space-y-2">
                            {uploadedFiles.map((file, index) => (
                              <li key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                                <span className="text-sm text-gray-700">{file.name}</span>
                                <span className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {submissionStatus && (
                      <div className={`p-4 rounded-lg ${
                        submissionStatus.includes('successfully') 
                          ? 'bg-green-50 text-green-800' 
                          : 'bg-red-50 text-red-800'
                      }`}>
                        <div className="flex items-center">
                          {submissionStatus.includes('successfully') ? (
                            <CheckCircle className="w-5 h-5 mr-2" />
                          ) : (
                            <AlertCircle className="w-5 h-5 mr-2" />
                          )}
                          {submissionStatus}
                        </div>
                      </div>
                    )}

                    <button
                      onClick={handleSubmitTender}
                      className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Submit Tender Application
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'auction' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Auction</h3>
                
                {!user ? (
                  <div className="text-center py-8">
                    <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Login Required</h4>
                    <p className="text-gray-600">Please login to access auction information</p>
                  </div>
                ) : !tender.eligibleForAuction ? (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Not Eligible</h4>
                    <p className="text-gray-600 mb-4">
                      You must complete KYC verification and submit your tender application to participate in the auction.
                    </p>
                    {!hasSubmitted && (
                      <button
                        onClick={() => setActiveTab('application')}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Submit Application
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <div className="flex items-center mb-4">
                        <Video className="w-8 h-8 text-blue-600 mr-3" />
                        <div>
                          <h4 className="text-lg font-semibold text-blue-900">Live Auction Details</h4>
                          <p className="text-blue-700">Secure video conferencing via Zoom integration</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="flex items-center text-blue-800">
                          <Calendar className="w-5 h-5 mr-2" />
                          <span>Date: {new Date(tender.auctionDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center text-blue-800">
                          <Clock className="w-5 h-5 mr-2" />
                          <span>Time: {tender.auctionTime}</span>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-lg mb-4">
                        <h5 className="font-semibold text-gray-900 mb-2">Auction Guidelines:</h5>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• Join the meeting 10 minutes before the scheduled time</li>
                          <li>• Keep your microphone muted unless speaking</li>
                          <li>• Bids must be placed clearly and audibly</li>
                          <li>• The auctioneer's decision is final</li>
                          <li>• Recording is not permitted</li>
                        </ul>
                      </div>

                      <button
                        onClick={() => onJoinAuction(tender.auctionLink)}
                        className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center"
                      >
                        <Video className="w-5 h-5 mr-2" />
                        Join Live Auction
                      </button>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <div className="flex items-start">
                        <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                        <div>
                          <h5 className="font-semibold text-yellow-800 mb-1">Important Notice</h5>
                          <p className="text-yellow-700 text-sm">
                            The auction link will be activated 30 minutes before the scheduled time. 
                            Make sure you have a stable internet connection and working camera/microphone.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}