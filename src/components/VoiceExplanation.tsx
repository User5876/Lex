import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { Play, Pause, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { toast } from "sonner";

const summaryText =
  "This employment contract establishes a full-time position for a Senior Software Engineer with comprehensive terms covering compensation, benefits, intellectual property rights, and termination conditions. The agreement includes a 90-day probationary period during which either party may terminate with two weeks' notice. Post-probation, termination requires 30 days' notice or severance payment.";

export function VoiceExplanation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState([80]);
  const [isMuted, setIsMuted] = useState(false);
  const [waveformBars] = useState(
    Array.from({ length: 50 }, () => Math.random() * 100)
  );

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  const handlePlayPause = () => {
    if (progress >= 100) {
      setProgress(0);
    }
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      toast.success("Playing audio summary");
    }
  };

  const handleRestart = () => {
    setProgress(0);
    setIsPlaying(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    toast.info(isMuted ? "Audio unmuted" : "Audio muted");
  };

  const formatTime = (percentage: number) => {
    const totalSeconds = 45; // Estimated total duration
    const currentSeconds = Math.floor((percentage / 100) * totalSeconds);
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl text-[#0B2447] mb-2">Voice Explanation Mode</h2>
        <p className="text-gray-600">
          Listen to AI-powered audio summary of your document
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="border-2 border-[#A5D7E8]/30 bg-gradient-to-br from-white to-[#A5D7E8]/5">
          <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
            <CardTitle className="text-xl flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-[#A5D7E8]" />
              Audio Summary Player
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {/* Waveform Visualization */}
            <div className="mb-8">
              <div className="flex items-end justify-center gap-1 h-40 bg-gradient-to-b from-[#A5D7E8]/10 to-[#19376D]/5 rounded-lg p-4">
                {waveformBars.map((height, index) => {
                  const isActive =
                    (index / waveformBars.length) * 100 <= progress;
                  return (
                    <motion.div
                      key={index}
                      className={`w-full rounded-full transition-all duration-200 ${
                        isActive
                          ? "bg-gradient-to-t from-[#0B2447] to-[#19376D]"
                          : "bg-gray-300"
                      }`}
                      animate={
                        isPlaying && isActive
                          ? {
                              height: [
                                `${height * 0.5}%`,
                                `${height}%`,
                                `${height * 0.5}%`,
                              ],
                            }
                          : { height: `${height * 0.5}%` }
                      }
                      transition={{
                        duration: 0.5,
                        repeat: isPlaying && isActive ? Infinity : 0,
                        ease: "easeInOut",
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2 text-sm text-gray-600">
                <span>{formatTime(progress)}</span>
                <span>{formatTime(100)}</span>
              </div>
              <Slider
                value={[progress]}
                onValueChange={(value) => setProgress(value[0])}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleRestart}
                  className="h-12 w-12 rounded-full border-[#19376D]/30 hover:border-[#19376D]"
                >
                  <RotateCcw className="h-5 w-5" />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  size="icon"
                  onClick={handlePlayPause}
                  className="h-16 w-16 rounded-full bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] shadow-lg"
                >
                  <AnimatePresence mode="wait">
                    {isPlaying ? (
                      <motion.div
                        key="pause"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Pause className="h-7 w-7" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="play"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Play className="h-7 w-7 ml-1" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleMute}
                  className="h-12 w-12 rounded-full border-[#19376D]/30 hover:border-[#19376D]"
                >
                  {isMuted ? (
                    <VolumeX className="h-5 w-5 text-red-600" />
                  ) : (
                    <Volume2 className="h-5 w-5" />
                  )}
                </Button>
              </motion.div>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-3 max-w-xs mx-auto">
              <VolumeX className="h-4 w-4 text-gray-600" />
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={100}
                step={1}
                className="flex-1"
              />
              <Volume2 className="h-4 w-4 text-gray-600" />
            </div>

            {/* Summary Text */}
            <div className="mt-8 p-6 bg-[#A5D7E8]/10 border-2 border-[#19376D]/20 rounded-lg">
              <h3 className="text-sm text-gray-600 mb-3">Summary Transcript</h3>
              <p className="text-sm text-gray-800 leading-relaxed">
                {summaryText.split(" ").map((word, index) => {
                  const wordProgress =
                    (index / summaryText.split(" ").length) * 100;
                  const isHighlighted = wordProgress <= progress;
                  return (
                    <motion.span
                      key={index}
                      className={`transition-all duration-200 ${
                        isHighlighted
                          ? "text-[#0B2447] bg-[#A5D7E8]/30 px-0.5 rounded"
                          : "text-gray-800"
                      }`}
                    >
                      {word}{" "}
                    </motion.span>
                  );
                })}
              </p>
            </div>

            {/* Voice Settings */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <Card
                className="border-2 border-[#A5D7E8]/30 cursor-pointer hover:border-[#19376D] transition-all"
                onClick={() => {
                  const speeds = [
                    "0.5x",
                    "0.75x",
                    "1.0x",
                    "1.25x",
                    "1.5x",
                    "2.0x",
                  ];
                  const current = speeds.indexOf("1.0x");
                  const next = speeds[(current + 1) % speeds.length];
                  toast.success(`Playback speed changed to ${next}`);
                }}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl text-[#0B2447] mb-1">1.0x</div>
                  <div className="text-xs text-gray-600">Speed</div>
                </CardContent>
              </Card>
              <Card
                className="border-2 border-[#A5D7E8]/30 cursor-pointer hover:border-[#19376D] transition-all"
                onClick={() => {
                  const voices = ["Pro", "Natural", "Clear", "Casual"];
                  toast.success(`Voice changed to Natural`);
                }}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl text-[#0B2447] mb-1">Pro</div>
                  <div className="text-xs text-gray-600">Voice</div>
                </CardContent>
              </Card>
              <Card
                className="border-2 border-[#A5D7E8]/30 cursor-pointer hover:border-[#19376D] transition-all"
                onClick={() => {
                  const languages = ["EN", "ES", "FR", "DE", "ZH"];
                  toast.success(`Language changed to Spanish (ES)`);
                }}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl text-[#0B2447] mb-1">EN</div>
                  <div className="text-xs text-gray-600">Language</div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid md:grid-cols-3 gap-4"
      >
        <Card className="border-2 border-[#A5D7E8]/30">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center flex-shrink-0">
                <Volume2 className="h-4 w-4 text-[#A5D7E8]" />
              </div>
              <div>
                <h3 className="text-sm text-[#0B2447] mb-1">Natural Voice</h3>
                <p className="text-xs text-gray-600">
                  AI-powered professional narration
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#A5D7E8]/30">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center flex-shrink-0">
                <Play className="h-4 w-4 text-[#A5D7E8]" />
              </div>
              <div>
                <h3 className="text-sm text-[#0B2447] mb-1">Multi-Speed</h3>
                <p className="text-xs text-gray-600">
                  Adjust playback speed to your preference
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="border-2 border-[#A5D7E8]/30 cursor-pointer hover:border-[#19376D] hover:shadow-md transition-all"
          onClick={() => {
            toast.success("Downloading audio summary...");
            setTimeout(() => {
              toast.info("Audio file ready: employment_contract_summary.mp3");
            }, 1000);
          }}
        >
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center flex-shrink-0">
                <Volume2 className="h-4 w-4 text-[#A5D7E8]" />
              </div>
              <div>
                <h3 className="text-sm text-[#0B2447] mb-1">Download Audio</h3>
                <p className="text-xs text-gray-600">
                  Save and listen offline anytime
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
