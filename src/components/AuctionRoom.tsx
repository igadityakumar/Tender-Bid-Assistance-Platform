import React, { useState, useEffect } from 'react';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Users, 
  MessageCircle, 
  Gavel,
  DollarSign,
  Clock,
  User,
  Send,
  Phone,
  PhoneOff,
  Settings,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface AuctionRoomProps {
  tenderId: string;
  user: any;
  onLeave: () => void;
}

export default function AuctionRoom({ tenderId, user, onLeave }: AuctionRoomProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [currentBid, setCurrentBid] = useState(2500000);
  const [myBid, setMyBid] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [auctionStatus, setAuctionStatus] = useState('active'); // active, paused, ended
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds
  const [isConnected, setIsConnected] = useState(true);

  const participants = [
    { id: 1, name: 'Rajesh Kumar', company: 'Kumar Construction', isHost: false, isSpeaking: false },
    { id: 2, name: 'Priya Sharma', company: 'TechSol Solutions', isHost: false, isSpeaking: true },
    { id: 3, name: 'Admin User', company: 'MMRDA', isHost: true, isSpeaking: false },
    { id: 4, name: 'Amit Patel', company: 'Patel Builders', isHost: false, isSpeaking: false }
  ];

  const chatMessages = [
    { id: 1, user: 'Admin User', message: 'Welcome to the auction. Please keep your microphones muted unless bidding.', time: '10:00', isSystem: true },
    { id: 2, user: 'Rajesh Kumar', message: 'Good morning everyone', time: '10:01', isSystem: false },
    { id: 3, user: 'Admin User', message: 'Starting bid is ₹25,00,000. Do I hear ₹26,00,000?', time: '10:05', isSystem: true }
  ];

  const bidHistory = [
    { bidder: 'Rajesh Kumar', amount: 2500000, time: '10:05:30' },
    { bidder: 'Priya Sharma', amount: 2600000, time: '10:06:15' },
    { bidder: 'Amit Patel', amount: 2700000, time: '10:07:45' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatCurrency = (amount: number) => {
    return `₹ ${(amount / 100000).toFixed(1)} L`;
  };

  const handlePlaceBid = () => {
    if (myBid && parseFloat(myBid) > currentBid) {
      setCurrentBid(parseFloat(myBid));
      setMyBid('');
      // In real app, send bid to server
    }
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // In real app, send message to chat
      setChatMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${auctionStatus === 'active' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
              <span className="font-semibold">
                {auctionStatus === 'active' ? 'LIVE AUCTION' : 'AUCTION ENDED'}
              </span>
            </div>
            <div className="text-sm text-gray-300">
              Construction of Multi-Story Residential Complex
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeLeft)}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Users className="w-4 h-4" />
              <span>{participants.length} participants</span>
            </div>
            <button
              onClick={onLeave}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center"
            >
              <PhoneOff className="w-4 h-4 mr-2" />
              Leave
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Video Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Grid */}
          <div className="flex-1 p-4">
            <div className="grid grid-cols-2 gap-4 h-full">
              {participants.slice(0, 4).map((participant) => (
                <div key={participant.id} className="relative bg-gray-800 rounded-lg overflow-hidden">
                  {/* Mock video placeholder */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <User className="w-8 h-8" />
                      </div>
                      <div className="text-sm font-medium">{participant.name}</div>
                      <div className="text-xs text-gray-300">{participant.company}</div>
                    </div>
                  </div>
                  
                  {/* Participant info overlay */}
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="bg-black bg-opacity-50 rounded px-2 py-1 flex items-center justify-between">
                      <span className="text-xs">{participant.name}</span>
                      <div className="flex items-center space-x-1">
                        {participant.isHost && (
                          <span className="text-xs bg-blue-600 px-1 rounded">HOST</span>
                        )}
                        {participant.isSpeaking && (
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="bg-gray-800 px-6 py-4">
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => setIsAudioOn(!isAudioOn)}
                className={`p-3 rounded-full ${isAudioOn ? 'bg-gray-600 hover:bg-gray-500' : 'bg-red-600 hover:bg-red-500'} transition-colors`}
              >
                {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`p-3 rounded-full ${isVideoOn ? 'bg-gray-600 hover:bg-gray-500' : 'bg-red-600 hover:bg-red-500'} transition-colors`}
              >
                {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>
              
              <button className="p-3 rounded-full bg-gray-600 hover:bg-gray-500 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
          {/* Current Bid */}
          <div className="p-4 border-b border-gray-700">
            <div className="text-center">
              <div className="text-sm text-gray-300 mb-1">Current Highest Bid</div>
              <div className="text-2xl font-bold text-green-400 mb-2">
                {formatCurrency(currentBid)}
              </div>
              <div className="text-xs text-gray-400">
                Last bid by: Amit Patel
              </div>
            </div>
          </div>

          {/* Bidding Section */}
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-sm font-semibold mb-3 flex items-center">
              <Gavel className="w-4 h-4 mr-2" />
              Place Your Bid
            </h3>
            <div className="space-y-3">
              <div className="flex space-x-2">
                <input
                  type="number"
                  value={myBid}
                  onChange={(e) => setMyBid(e.target.value)}
                  placeholder="Enter bid amount"
                  className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handlePlaceBid}
                  disabled={!myBid || parseFloat(myBid) <= currentBid}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  Bid
                </button>
              </div>
              <div className="text-xs text-gray-400">
                Minimum bid: {formatCurrency(currentBid + 50000)}
              </div>
            </div>
          </div>

          {/* Bid History */}
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-sm font-semibold mb-3">Bid History</h3>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {bidHistory.reverse().map((bid, index) => (
                <div key={index} className="flex justify-between items-center text-xs">
                  <div>
                    <div className="text-white">{bid.bidder}</div>
                    <div className="text-gray-400">{bid.time}</div>
                  </div>
                  <div className="text-green-400 font-semibold">
                    {formatCurrency(bid.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat */}
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-sm font-semibold flex items-center">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat
              </h3>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-3">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className={`text-xs ${msg.isSystem ? 'text-blue-300' : 'text-white'}`}>
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold">{msg.user}</span>
                      <span className="text-gray-400">{msg.time}</span>
                    </div>
                    <div className={msg.isSystem ? 'italic' : ''}>{msg.message}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connection Status */}
      {!isConnected && (
        <div className="fixed top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-lg flex items-center">
          <AlertCircle className="w-4 h-4 mr-2" />
          Connection lost. Reconnecting...
        </div>
      )}
    </div>
  );
}