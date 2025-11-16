import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, X, Mic, MicOff, Volume2, VolumeX, User, Clock, CheckCircle2, PhoneCall } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";
import { callAPI } from "../services/api";

interface CallAgentProps {
  isOpen: boolean;
  onClose: () => void;
}

type CallStatus = 'idle' | 'connecting' | 'ringing' | 'active' | 'ended';

export function CallAgent({ isOpen, onClose }: CallAgentProps) {
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [callId, setCallId] = useState<string | null>(null);

  // Call duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === 'active') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  // Format call duration
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartCall = async () => {
    try {
      setCallStatus('connecting');
      toast.info("Connecting to support agent...");
      
      // Backend API: Initiate call
      const response = await callAPI.initiateCall();
      setCallId(response.callId);
      
      setCallStatus('ringing');
      
      // Simulate agent pickup (in production, this would be event-driven)
      setTimeout(() => {
        setCallStatus('active');
        toast.success("Connected to Support Agent");
      }, 3000);
    } catch (error) {
      toast.error("Failed to initiate call. Please try again.");
      setCallStatus('idle');
    }
  };

  const handleEndCall = async () => {
    try {
      if (callId) {
        // Backend API: End call
        await callAPI.endCall(callId);
      }
      
      setCallStatus('ended');
      toast.success(`Call ended. Duration: ${formatDuration(callDuration)}`);
      
      setTimeout(() => {
        setCallStatus('idle');
        setCallDuration(0);
        setIsMuted(false);
        setCallId(null);
        onClose();
      }, 3000);
    } catch (error) {
      toast.error("Error ending call");
      setCallStatus('idle');
      onClose();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    toast.success(isMuted ? "Microphone unmuted" : "Microphone muted");
  };

  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
    toast.success(isSpeakerOn ? "Speaker off" : "Speaker on");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget && callStatus === 'idle') {
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-md"
        >
          <Card className="overflow-hidden border-2 border-[#19376D]/30 shadow-2xl">
            <CardContent className="p-0">
              {/* Idle State - Voice Call Only */}
              {callStatus === 'idle' && (
                <div className="p-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-full flex items-center justify-center"
                  >
                    <Phone className="h-12 w-12 text-[#A5D7E8]" />
                  </motion.div>
                  
                  <h2 className="text-2xl text-[#0B2447] mb-2">Contact Support Agent</h2>
                  <p className="text-gray-600 mb-8">Get instant help from our legal support team</p>
                  
                  <div className="space-y-3">
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        onClick={handleStartCall}
                        className="w-full bg-gradient-to-r from-[#0B2447] to-[#19376D] h-14"
                        size="lg"
                      >
                        <Phone className="mr-3 h-5 w-5" />
                        Start Voice Call
                      </Button>
                    </motion.div>
                    
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        onClick={onClose}
                        variant="outline"
                        className="w-full"
                      >
                        Cancel
                      </Button>
                    </motion.div>
                  </div>

                  <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-start gap-3 text-left">
                      <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="text-blue-900 mb-1">Average wait time: 30 seconds</p>
                        <p className="text-blue-700 text-xs">Available 24/7 for premium members</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Connecting State */}
              {callStatus === 'connecting' && (
                <div className="p-8 text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-full flex items-center justify-center"
                  >
                    <Phone className="h-12 w-12 text-[#A5D7E8]" />
                  </motion.div>
                  <h2 className="text-2xl text-[#0B2447] mb-2">Connecting...</h2>
                  <p className="text-gray-600">Finding available agent</p>
                </div>
              )}

              {/* Ringing State */}
              {callStatus === 'ringing' && (
                <div className="p-8 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-24 h-24 mx-auto mb-6"
                  >
                    <Avatar className="w-24 h-24 border-4 border-[#A5D7E8]">
                      <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Support" />
                      <AvatarFallback className="bg-[#0B2447] text-white text-2xl">
                        <User className="h-12 w-12" />
                      </AvatarFallback>
                    </Avatar>
                  </motion.div>
                  <h2 className="text-2xl text-[#0B2447] mb-1">Support Agent</h2>
                  <Badge variant="outline" className="mb-4">Legal Support Specialist</Badge>
                  <motion.p
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-gray-600"
                  >
                    Calling...
                  </motion.p>
                  
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={handleEndCall}
                      variant="destructive"
                      className="mt-6 w-16 h-16 rounded-full"
                      size="lg"
                    >
                      <X className="h-6 w-6" />
                    </Button>
                  </motion.div>
                </div>
              )}

              {/* Active Call State */}
              {callStatus === 'active' && (
                <div>
                  {/* Agent Avatar Area */}
                  <div className="relative bg-gradient-to-br from-[#0B2447] to-[#19376D] p-8 text-center">
                    <motion.div
                      animate={{ scale: [1, 1.02, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-32 h-32 mx-auto mb-4"
                    >
                      <Avatar className="w-32 h-32 border-4 border-[#A5D7E8]">
                        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Support" />
                        <AvatarFallback className="bg-[#A5D7E8] text-[#0B2447] text-4xl">
                          <User className="h-16 w-16" />
                        </AvatarFallback>
                      </Avatar>
                    </motion.div>
                    
                    <h3 className="text-xl text-white mb-1">Support Agent</h3>
                    <Badge variant="secondary" className="mb-3 bg-[#A5D7E8] text-[#0B2447]">
                      Legal Support Specialist
                    </Badge>
                    
                    <div className="flex items-center justify-center gap-2 text-[#A5D7E8]">
                      <Clock className="h-4 w-4" />
                      <span className="text-lg tabular-nums">{formatDuration(callDuration)}</span>
                    </div>
                  </div>

                  {/* Call Controls */}
                  <div className="p-6 bg-white">
                    <div className="flex justify-center gap-4 mb-6">
                      {/* Mute Button */}
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          onClick={toggleMute}
                          variant="outline"
                          className={`w-14 h-14 rounded-full ${isMuted ? 'bg-red-100 border-red-300' : ''}`}
                        >
                          {isMuted ? <MicOff className="h-5 w-5 text-red-600" /> : <Mic className="h-5 w-5" />}
                        </Button>
                      </motion.div>

                      {/* End Call Button */}
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          onClick={handleEndCall}
                          variant="destructive"
                          className="w-16 h-16 rounded-full"
                        >
                          <PhoneCall className="h-6 w-6 rotate-135" />
                        </Button>
                      </motion.div>

                      {/* Speaker Button */}
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          onClick={toggleSpeaker}
                          variant="outline"
                          className={`w-14 h-14 rounded-full ${!isSpeakerOn ? 'bg-red-100 border-red-300' : ''}`}
                        >
                          {isSpeakerOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 text-red-600" />}
                        </Button>
                      </motion.div>
                    </div>

                    {/* Call Info */}
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600 text-center">
                        {isMuted && "🔇 You are muted • "}
                        Connected via voice call
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Call Ended State */}
              {callStatus === 'ended' && (
                <div className="p-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center"
                  >
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                  </motion.div>
                  
                  <h2 className="text-2xl text-[#0B2447] mb-2">Call Ended</h2>
                  <p className="text-gray-600 mb-4">Duration: {formatDuration(callDuration)}</p>
                  
                  <div className="p-4 bg-blue-50 rounded-lg mb-6">
                    <p className="text-sm text-blue-900">
                      Thank you for contacting LexiSummarize support. A summary of this call has been sent to your email.
                    </p>
                  </div>
                  
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Button
                      onClick={onClose}
                      className="w-full bg-gradient-to-r from-[#0B2447] to-[#19376D]"
                    >
                      Close
                    </Button>
                  </motion.div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
