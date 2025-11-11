import React, { useState, useRef } from 'react';
import { Search, TrendingUp, Shield, Users, FileText, Clock, MapPin, Building, Bell, ArrowRight, CheckCircle, Star, Globe, Zap, Award, Play, ChevronRight } from 'lucide-react';
import { ChevronLeft } from "lucide-react";
import Delhi from "./assests/Delhi.png"
import Gujrat from "./assests/Gujarat.webp"
import UttarPradesh from "./assests/UttarPradesh.webp"
import Rajasthan from "./assests/Rajasthan.webp"
import MadhyaPradesh from "./assests/MadhyaPradesh.webp"
// import "./assests"

interface HomePageProps {
  onPageChange: (page: string) => void;
  onViewTender?: (tenderId: string) => void;
}

export default function HomePage({ onPageChange, onViewTender }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const scrollRef = useRef(null);

  const scrollLeft = () => scrollRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  const scrollRight = () => scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" });

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'construction', name: 'Construction' },
    { id: 'it', name: 'IT Services' },
    { id: 'Education', name: 'Education' },
    { id: 'healthcare', name: 'Healthcare' },
    { id: 'Defence & Security', name: 'Defence & Security ' },
    { id: 'Energy & Power ', name: 'Energy & Power' },
    { id: 'Telecom', name: 'Telecom' },
    { id: 'Transportation & Logistics', name: 'Transportation & Logistics' },
    { id: 'Agriculture & Food Supply', name: 'Agriculture & Food Supply' },
    { id: 'Water & Sanitation', name: 'Water & Sanitation' },
    { id: 'Banking & Finance', name: 'Banking & Finance' },
    { id: 'Oil, Gas & Petrochemical', name: 'Oil, Gas & Petrochemical' },
    { id: 'Mining & Metals Tenders', name: 'Mining & Metals Tenders' },
    { id: 'Tourism & Hospitality', name: 'Tourism & Hospitality' },
    { id: 'transport', name: 'Transport' }
  ];

  const stats = [
    { label: 'Active Tenders', value: '1000+', icon: FileText, color: 'text-violet-600' },
    { label: 'Registered Users', value: '85,00+', icon: Users, color: 'text-blue-600' },
    { label: 'Success Rate', value: '94%', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Years Experience', value: '4+', icon: Shield, color: 'text-orange-600' }
  ];

  const features = [
    {
      icon: Search,
      title: 'Smart Tender Discovery',
      description: 'AI-powered search and matching algorithms to find the most relevant opportunities for your business.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Bell,
      title: 'Real-time Notifications',
      description: 'Instant alerts for new tenders, deadline reminders, and auction invitations delivered across all channels.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Shield,
      title: 'Secure KYC Verification',
      description: 'Bank-grade security with Aadhaar and PAN verification ensuring trusted and compliant bidding.',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: FileText,
      title: 'Digital Document Hub',
      description: 'Centralized document management with watermarking, version control, and secure cloud storage.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Globe,
      title: 'Live Video Auctions',
      description: 'Participate in real-time auctions with integrated video conferencing and transparent bidding.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      icon: Zap,
      title: 'Instant Submissions',
      description: 'Submit tenders in minutes with pre-filled forms, automated validations, and instant confirmations.',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const recentTenders = [
    {
      id: 1,
      title: 'Smart City Infrastructure Development - Phase III',
      organization: 'Mumbai Metropolitan Region Development Authority',
      value: 250000000,
      deadline: '2025-01-30',
      location: 'Mumbai, Maharashtra',
      category: 'construction',
      urgency: 'high'
    },
    {
      id: 2,
      title: 'Construction of Six-Lane Flyover on NH-48',
      organization: 'National Highways Authority of India (NHAI)',
      value: 1200000000,
      deadline: '2025-11-30',
      location: 'East Champaran, Bihar',
      category: 'construction',
      urgency: 'high'
    },

    {
      id: 3,
      title: 'Digital Transformation & Cloud Migration Services',
      organization: 'Karnataka State Electronics Development Corporation',
      value: 15000000,
      deadline: '2025-02-15',
      location: 'Bangalore, Karnataka',
      category: 'it',
      urgency: 'medium'
    },
    {
      id: 4,
      title: 'Advanced Medical Equipment Procurement Program',
      organization: 'All India Institute of Medical Sciences, Delhi',
      value: 8500000,
      deadline: '2025-02-10',
      location: 'New Delhi',
      category: 'healthcare',
      urgency: 'high'
    },
    {
      id: 5,
      title: 'Supply & Deployment of IT Infrastructure for E-Governance Project',
      organization: 'Department of Information Technology, Karnataka',
      value: 325000000,
      deadline: '2025-12-20',
      location: 'Bengaluru, Karnataka',
      category: 'IT',
      urgency: 'medium'
    },
    {
      id: 6,
      title: 'Procurement of 500 Electric Buses with Charging Infrastructure',
      organization: 'Delhi Transport Corporation (DTC), New Delhi',
      value: 750000000,
      deadline: '2025-11-15',
      location: 'New Delhi, Delhi',
      category: 'transport',
      urgency: 'high'
    },

  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      company: 'Kumar Construction Ltd.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'BidAssist transformed our tender process. We\'ve won 40% more contracts since joining the platform.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      company: 'TechSol Solutions',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'The live auction feature is revolutionary. Transparent, efficient, and saves us countless hours.',
      rating: 5
    },
    {
      name: 'Amit Patel',
      company: 'Patel Healthcare Systems',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      quote: 'KYC verification and document management made compliance effortless. Highly recommended!',
      rating: 5
    }
  ];

  const states = [
    {
      id: 1,
      name: "Rajasthan",
      tenders: "2.9 Million",
      image: Rajasthan
    },
    {
      id: 2,
      name: "Uttar Pradesh",
      tenders: "2.9 Million",
      image: UttarPradesh
    },
    {
      id: 3,
      name: "Madhya Pradesh",
      tenders: "1.1 Million",
      image: MadhyaPradesh
    },
    {
      id: 4,
      name: "Delhi",
      tenders: "901.3K",
      image: Delhi,
    },
    {
      id: 5,
      name: "Gujarat",
      tenders: "1.1 Million",
      image: Gujrat
    },
  ];

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(1)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)} L`;
    } else {
      return `₹${amount.toLocaleString()}`;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-50 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default: return 'bg-green-50 text-green-700 border-green-200';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Stripe-inspired */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-violet-200/50 via-blue-200/50 to-cyan-200/50 rounded-full blur-3xl opacity-60"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-full text-sm font-medium text-slate-700 mb-8 shadow-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              Trusted by 85,00+ businesses across India
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-8 tracking-tight">
              Win more{' '}
              <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                government,Private tenders
              </span>{' '}
              with BidAssist
            </h1>

            <p className="text-xl sm:text-2xl text-slate-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              The most advanced tender management platform in India. From discovery to live auctions,
              we handle everything so you can focus on winning.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={() => onPageChange('register')}
                className="group bg-slate-900 text-white px-8 py-4 rounded-lg hover:bg-slate-800 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                Start winning today
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onPageChange('tenders')}
                className="bg-white text-slate-900 px-8 py-4 rounded-lg hover:bg-slate-50 transition-colors font-semibold text-lg border border-slate-200 shadow-sm hover:shadow-md flex items-center justify-center"
              >
                <Play className="mr-2 w-5 h-5" />
                Watch demo
              </button>
            </div>

            {/* Search Bar */}
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl p-2 shadow-xl border border-slate-200">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search tenders by keyword, location, or organization..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 text-slate-900 bg-transparent border-0 focus:ring-0 focus:outline-none text-lg placeholder-slate-500"
                    />
                  </div>
                  <div className="md:w-48">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-4 py-4 text-slate-900 bg-transparent border-0 focus:ring-0 focus:outline-none text-lg"
                    >
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => onPageChange('tenders')}
                    className="bg-slate-900 text-white px-8 py-4 rounded-xl hover:bg-slate-800 transition-colors font-semibold flex items-center justify-center"
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-12 h-12 ${stat.color} mx-auto mb-4 flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                win more tenders
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our comprehensive platform handles every aspect of the tender process,
              from discovery to award, with enterprise-grade security and compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group p-8 bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-200">
                <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Tenders Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                Latest opportunities
              </h2>
              <p className="text-xl text-slate-600">
                High-value tenders from verified government and private organizations
              </p>
            </div>
            <button
              onClick={() => onPageChange("tenders")}
              className="hidden lg:flex items-center text-slate-600 hover:text-slate-900 font-medium group"
            >
              View all tenders
              <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Horizontal Scroll Section */}
          <div className="relative">
            {/* Left Scroll Button */}
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10 hover:bg-slate-100 hidden md:block"
            >
              <ChevronLeft className="w-6 h-6 text-slate-700" />
            </button>

            {/* Scrollable Container */}
            <div
              ref={scrollRef}
              className="flex overflow-x-auto space-x-6 scrollbar-hide scroll-smooth px-1"
            >
              {recentTenders.map((tender) => (
                <div
                  key={tender.id}
                  className="flex-shrink-0 w-80 bg-white rounded-2xl p-6 border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getUrgencyColor(
                        tender.urgency
                      )}`}
                    >
                      {tender.urgency === "high"
                        ? "Urgent"
                        : tender.urgency === "medium"
                          ? "Moderate"
                          : "Standard"}
                    </div>
                    <div className="text-sm text-slate-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {tender.deadline}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-4 line-clamp-2 group-hover:text-violet-600 transition-colors">
                    {tender.title}
                  </h3>

                  <div className="text-sm text-slate-600 mb-4 flex items-center">
                    <Building className="w-4 h-4 mr-2" />
                    {tender.organization}
                  </div>

                  <div className="flex justify-between items-center mb-6">
                    <div className="text-xl font-bold text-slate-900">
                      {formatCurrency(tender.value)}
                    </div>
                    <div className="text-sm text-slate-500 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {tender.location}
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      onViewTender && onViewTender(tender.id.toString())
                    }
                    className="w-full bg-slate-900 text-white py-3 px-6 rounded-xl hover:bg-slate-800 transition-colors font-semibold"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>

            {/* Right Scroll Button */}
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10 hover:bg-slate-100 hidden md:block"
            >
              <ChevronRight className="w-6 h-6 text-slate-700" />
            </button>
          </div>

          <div className="text-center mt-12 lg:hidden">
            <button
              onClick={() => onPageChange("tenders")}
              className="bg-slate-900 text-white px-8 py-4 rounded-xl hover:bg-slate-800 transition-colors font-semibold"
            >
              View all tenders
            </button>
          </div>
        </div>
      </section>

      {/* Tenders By States */}
      <section className="py-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-16 tracking-tight">
            Explore by States
          </h2>

          <div className="relative">
            {/* Left Scroll Button */}
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10 hover:bg-slate-100 hidden md:block"
            >
              <ChevronLeft className="w-6 h-6 text-slate-700" />
            </button>

            {/* Scrollable container */}
            <div
              ref={scrollRef}
              className="flex overflow-x-auto space-x-6 scrollbar-hide scroll-smooth px-1"
            >
              {states.map((state) => (
                <div
                  key={state.id}
                  className="flex-shrink-0 w-80 bg-white rounded-2xl p-6 border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-200"
                >
                  {/* State Image */}
                  <div className="w-full h-40 flex items-center justify-center mb-6">
                    {/* Replace src with your state map image */}
                    <img
                      src={state.image}
                      alt={`${state.name} map`}
                      className="object-contain w-full h-full"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 text-center">
                    {state.name} Tenders
                  </h3>
                  <p className="text-slate-600 text-center mb-4">
                    {state.tenders} Tenders
                  </p>

                  <div className="flex justify-center">
                    <button
                      onClick={() => onPageChange("tenders")}
                      className="bg-white border border-slate-300 text-blue-600 font-semibold px-6 py-2 rounded-xl shadow-sm hover:bg-blue-50 transition-all"
                    >
                      View More
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Scroll Button */}
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10 hover:bg-slate-100 hidden md:block"
            >
              <ChevronRight className="w-6 h-6 text-slate-700" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Trusted by industry leaders
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Join thousands of successful businesses who have transformed their tender process with BidAssist
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 border border-slate-200">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-slate-700 mb-6 text-lg leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <div className="font-semibold text-slate-900">{testimonial.name}</div>
                    <div className="text-slate-600 text-sm">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
            Ready to transform your
            <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              tender success?
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-4xl mx-auto">
            Join 85,00+ businesses who trust BidAssist for their tender management.
            Start winning more contracts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => onPageChange('register')}
              className="bg-white text-slate-900 px-8 py-4 rounded-xl hover:bg-slate-100 transition-colors font-bold text-lg shadow-xl"
            >
              Get started for free
            </button>
            <button
              onClick={() => onPageChange('tenders')}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-slate-900 transition-all duration-300 font-bold text-lg"
            >
              Explore tenders
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-slate-400">
            <div className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              <span>Bank-grade security</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Government approved</span>
            </div>
            <div className="flex items-center">
              <Award className="w-5 h-5 mr-2" />
              <span>ISO certified platform</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}