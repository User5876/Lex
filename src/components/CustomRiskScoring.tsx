import { useState } from "react";
import { motion } from "motion/react";
import {
  Shield,
  Sliders,
  Save,
  RotateCcw,
  Building2,
  Zap,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { toast } from "sonner";

interface ClauseThreshold {
  id: string;
  name: string;
  description: string;
  lowThreshold: number;
  mediumThreshold: number;
  highThreshold: number;
}

const defaultThresholds: ClauseThreshold[] = [
  {
    id: "noncompete",
    name: "Non-Compete Duration",
    description: "Acceptable timeframe for non-compete agreements",
    lowThreshold: 6,
    mediumThreshold: 12,
    highThreshold: 18,
  },
  {
    id: "ip",
    name: "IP Assignment Scope",
    description: "Breadth of intellectual property assignment",
    lowThreshold: 3,
    mediumThreshold: 6,
    highThreshold: 9,
  },
  {
    id: "termination",
    name: "Termination Notice Period",
    description: "Required notice days for termination",
    lowThreshold: 30,
    mediumThreshold: 60,
    highThreshold: 90,
  },
  {
    id: "liability",
    name: "Liability Cap",
    description: "Maximum liability as multiple of contract value",
    lowThreshold: 1,
    mediumThreshold: 3,
    highThreshold: 5,
  },
  {
    id: "indemnification",
    name: "Indemnification Scope",
    description: "Breadth of indemnification obligations",
    lowThreshold: 3,
    mediumThreshold: 7,
    highThreshold: 10,
  },
];

const riskProfiles = {
  startup: {
    name: "Startup / Growth",
    description: "Flexible risk tolerance for fast-moving environments",
    icon: Zap,
    adjustments: {
      lowThreshold: 0.8,
      mediumThreshold: 0.9,
      highThreshold: 1.2,
    },
  },
  enterprise: {
    name: "Enterprise / Conservative",
    description: "Strict compliance and risk minimization",
    icon: Building2,
    adjustments: {
      lowThreshold: 1.2,
      mediumThreshold: 1.1,
      highThreshold: 0.8,
    },
  },
  balanced: {
    name: "Balanced / Standard",
    description: "Moderate risk tolerance for most organizations",
    icon: Users,
    adjustments: { lowThreshold: 1, mediumThreshold: 1, highThreshold: 1 },
  },
};

export function CustomRiskScoring() {
  const [selectedProfile, setSelectedProfile] =
    useState<keyof typeof riskProfiles>("balanced");
  const [thresholds, setThresholds] =
    useState<ClauseThreshold[]>(defaultThresholds);
  const [hasChanges, setHasChanges] = useState(false);

  const applyProfile = (profileKey: keyof typeof riskProfiles) => {
    setSelectedProfile(profileKey);
    const profile = riskProfiles[profileKey];

    const adjustedThresholds = defaultThresholds.map((threshold) => ({
      ...threshold,
      lowThreshold: Math.round(
        threshold.lowThreshold * profile.adjustments.lowThreshold
      ),
      mediumThreshold: Math.round(
        threshold.mediumThreshold * profile.adjustments.mediumThreshold
      ),
      highThreshold: Math.round(
        threshold.highThreshold * profile.adjustments.highThreshold
      ),
    }));

    setThresholds(adjustedThresholds);
    setHasChanges(true);
    toast.success(`Applied ${profile.name} profile`);
  };

  const handleThresholdChange = (
    id: string,
    field: "lowThreshold" | "mediumThreshold" | "highThreshold",
    value: number[]
  ) => {
    setThresholds((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: value[0] } : t))
    );
    setHasChanges(true);
  };

  const handleSave = () => {
    toast.success("Risk scoring configuration saved!");
    setHasChanges(false);
  };

  const handleReset = () => {
    setThresholds(defaultThresholds);
    setSelectedProfile("balanced");
    setHasChanges(false);
    toast.info("Reset to default settings");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 p-8">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl text-[#0B2447] mb-2">Custom Risk Scoring</h1>
          <p className="text-gray-600">
            Adjust risk sensitivity and thresholds based on your organization's
            needs
          </p>
        </motion.div>

        <Tabs defaultValue="profiles" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="profiles">Risk Profiles</TabsTrigger>
            <TabsTrigger value="custom">Manual Adjustment</TabsTrigger>
          </TabsList>

          {/* Risk Profiles Tab */}
          <TabsContent value="profiles">
            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(riskProfiles).map(([key, profile], index) => {
                const Icon = profile.icon;
                const isActive = selectedProfile === key;

                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                  >
                    <Card
                      className={`cursor-pointer border-2 transition-all ${
                        isActive
                          ? "border-[#19376D] bg-[#A5D7E8]/10 shadow-lg"
                          : "border-gray-200 hover:border-[#A5D7E8]/50"
                      }`}
                      onClick={() =>
                        applyProfile(key as keyof typeof riskProfiles)
                      }
                    >
                      <CardContent className="p-6 text-center">
                        <div
                          className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                            isActive
                              ? "bg-gradient-to-br from-[#0B2447] to-[#19376D]"
                              : "bg-gray-100"
                          }`}
                        >
                          <Icon
                            className={`h-8 w-8 ${
                              isActive ? "text-[#A5D7E8]" : "text-gray-600"
                            }`}
                          />
                        </div>
                        <h3 className="text-lg text-[#0B2447] mb-2">
                          {profile.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                          {profile.description}
                        </p>
                        {isActive && (
                          <Badge
                            variant="outline"
                            className="bg-[#A5D7E8]/20 border-[#19376D]"
                          >
                            Active Profile
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Profile Comparison */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-[#0B2447]">
                    Current Configuration Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {thresholds.slice(0, 3).map((threshold, index) => (
                      <motion.div
                        key={threshold.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="text-sm text-[#0B2447] mb-1">
                            {threshold.name}
                          </p>
                          <p className="text-xs text-gray-600">
                            {threshold.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className="text-xs bg-green-50 border-green-300 text-green-700"
                          >
                            ≤{threshold.lowThreshold}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {threshold.lowThreshold + 1}-
                            {threshold.mediumThreshold}
                          </Badge>
                          <Badge variant="destructive" className="text-xs">
                            {threshold.mediumThreshold + 1}+
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Manual Adjustment Tab */}
          <TabsContent value="custom">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447] flex items-center gap-2">
                  <Sliders className="h-5 w-5" />
                  Fine-tune Risk Thresholds
                </CardTitle>
                <p className="text-sm text-gray-600">
                  Manually adjust thresholds for each clause type
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {thresholds.map((threshold, index) => (
                    <motion.div
                      key={threshold.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-6 bg-gray-50 rounded-lg space-y-4"
                    >
                      <div>
                        <h3 className="text-sm text-[#0B2447] mb-1">
                          {threshold.name}
                        </h3>
                        <p className="text-xs text-gray-600">
                          {threshold.description}
                        </p>
                      </div>

                      <div className="space-y-4">
                        {/* Low Threshold */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label className="text-xs">
                              Low Risk Threshold
                            </Label>
                            <Badge
                              variant="outline"
                              className="bg-green-50 border-green-300 text-green-700"
                            >
                              ≤{threshold.lowThreshold}
                            </Badge>
                          </div>
                          <Slider
                            value={[threshold.lowThreshold]}
                            onValueChange={(value) =>
                              handleThresholdChange(
                                threshold.id,
                                "lowThreshold",
                                value
                              )
                            }
                            max={
                              threshold.id === "termination"
                                ? 60
                                : threshold.id === "liability"
                                ? 3
                                : 12
                            }
                            min={1}
                            step={1}
                            className="w-full"
                          />
                        </div>

                        {/* Medium Threshold */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label className="text-xs">
                              Medium Risk Threshold
                            </Label>
                            <Badge variant="secondary" className="text-xs">
                              {threshold.lowThreshold + 1}-
                              {threshold.mediumThreshold}
                            </Badge>
                          </div>
                          <Slider
                            value={[threshold.mediumThreshold]}
                            onValueChange={(value) =>
                              handleThresholdChange(
                                threshold.id,
                                "mediumThreshold",
                                value
                              )
                            }
                            max={
                              threshold.id === "termination"
                                ? 120
                                : threshold.id === "liability"
                                ? 6
                                : 24
                            }
                            min={threshold.lowThreshold + 1}
                            step={1}
                            className="w-full"
                          />
                        </div>

                        {/* High Threshold */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <Label className="text-xs">
                              High Risk Threshold
                            </Label>
                            <Badge variant="destructive" className="text-xs">
                              {threshold.mediumThreshold + 1}+
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600">
                            Values above {threshold.mediumThreshold} are
                            considered high risk
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        {hasChanges && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex gap-4"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#0B2447] to-[#19376D]"
                onClick={handleSave}
              >
                <Save className="mr-2 h-5 w-5" />
                Save Configuration
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button size="lg" variant="outline" onClick={handleReset}>
                <RotateCcw className="mr-2 h-5 w-5" />
                Reset to Defaults
              </Button>
            </motion.div>
          </motion.div>
        )}

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6"
        >
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Shield className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-900 mb-2">
                    How Risk Scoring Works
                  </p>
                  <ul className="text-xs text-blue-800 space-y-1 list-disc list-inside">
                    <li>
                      Risk profiles provide pre-configured settings for common
                      organizational types
                    </li>
                    <li>
                      Manual adjustments allow fine-grained control over each
                      clause type threshold
                    </li>
                    <li>
                      Changes apply immediately to all future document analyses
                    </li>
                    <li>
                      Existing documents can be re-analyzed with new thresholds
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
