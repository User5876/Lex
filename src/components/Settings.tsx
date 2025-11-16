import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Moon, Sun, Globe, FileText, Bell, Shield, User, Server, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { settingsAPI, getAPIConfig } from "../services/api";

export function Settings() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState('en');
  const [summaryTone, setSummaryTone] = useState('professional');
  const [autoSummarize, setAutoSummarize] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [apiEndpoint, setApiEndpoint] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  useEffect(() => {
    // Load current API configuration
    const config = getAPIConfig();
    setApiEndpoint(config.baseUrl);
  }, []);

  const handleTestConnection = async () => {
    if (!apiEndpoint.trim()) {
      toast.error('Please enter an API endpoint');
      return;
    }

    setConnectionStatus('testing');
    toast.info('Testing connection...');

    try {
      const result = await settingsAPI.updateAPIConnection({
        baseUrl: apiEndpoint,
        timeout: 30000
      });

      if (result.success) {
        setConnectionStatus('success');
        toast.success('Connection successful! API endpoint updated.');
      } else {
        setConnectionStatus('error');
        toast.error(`Connection failed: ${result.message}`);
      }
    } catch (error) {
      setConnectionStatus('error');
      toast.error('Failed to connect to the API endpoint');
    }
  };

  const handleSave = async () => {
    try {
      await settingsAPI.update({
        theme,
        language,
        summaryTone,
        autoSummarize,
        emailNotifications
      });
      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl text-[#0B2447] mb-2">Settings</h1>
          <p className="text-gray-600">Customize your LexiSummarize experience</p>
        </motion.div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447] flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile Settings
              </CardTitle>
              <CardDescription>Manage your account information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <input
                    id="firstName"
                    type="text"
                    defaultValue="Jane"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#19376D]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <input
                    id="lastName"
                    type="text"
                    defaultValue="Smith"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#19376D]"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <input
                  id="email"
                  type="email"
                  defaultValue="jane.smith@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#19376D]"
                />
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447] flex items-center gap-2">
                {theme === 'light' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                Appearance
              </CardTitle>
              <CardDescription>Customize the look and feel</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Theme</Label>
                  <p className="text-sm text-gray-600">Choose your preferred theme</p>
                </div>
                <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
                  <motion.button
                    onClick={() => {
                      setTheme('light');
                      toast.success('Theme changed to Light');
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded flex items-center gap-2 transition-all duration-300 ${
                      theme === 'light'
                        ? 'bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Sun className="h-4 w-4" />
                    Light
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      setTheme('dark');
                      toast.success('Theme changed to Dark');
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded flex items-center gap-2 transition-all duration-300 ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Moon className="h-4 w-4" />
                    Dark
                  </motion.button>
                </div>
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* Language & Regional */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447] flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Language & Regional
              </CardTitle>
              <CardDescription>Set your language preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language">Display Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger id="language" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                    <SelectItem value="zh">中文</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* Summary Preferences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447] flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Summary Preferences
              </CardTitle>
              <CardDescription>Configure how summaries are generated</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="tone">Default Summary Tone</Label>
                <Select value={summaryTone} onValueChange={setSummaryTone}>
                  <SelectTrigger id="tone" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="simplified">Simplified</SelectItem>
                    <SelectItem value="neutral">Neutral</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-600">
                  Choose how technical or accessible you want the summaries to be
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-Summarize on Upload</Label>
                  <p className="text-sm text-gray-600">Automatically generate summaries when documents are uploaded</p>
                </div>
                <Switch 
                  checked={autoSummarize} 
                  onCheckedChange={setAutoSummarize}
                />
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447] flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>Manage your notification preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-600">Receive email updates when summaries are ready</p>
                </div>
                <Switch 
                  checked={emailNotifications} 
                  onCheckedChange={setEmailNotifications}
                />
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* API Configuration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader>
                <CardTitle className="text-xl text-[#0B2447] flex items-center gap-2">
                  <Server className="h-5 w-5" />
                  Backend API Configuration
                </CardTitle>
                <CardDescription>Connect to your custom backend API</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="apiEndpoint">API Endpoint URL</Label>
                  <div className="flex gap-2">
                    <input
                      id="apiEndpoint"
                      type="url"
                      value={apiEndpoint}
                      onChange={(e) => setApiEndpoint(e.target.value)}
                      placeholder="https://api.your-domain.com/v1"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#19376D]"
                    />
                    <Button
                      onClick={handleTestConnection}
                      disabled={connectionStatus === 'testing'}
                      variant="outline"
                      className="border-[#19376D]/30 hover:border-[#19376D]"
                    >
                      {connectionStatus === 'testing' ? 'Testing...' : 'Test Connection'}
                    </Button>
                  </div>
                  <p className="text-xs text-gray-600">
                    Enter your backend API base URL. Changes are saved automatically after successful connection test.
                  </p>
                </div>

                {connectionStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-green-800">
                      Connected successfully to backend API
                    </span>
                  </motion.div>
                )}

                {connectionStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <XCircle className="h-5 w-5 text-red-600" />
                    <span className="text-sm text-red-800">
                      Failed to connect. Please check the URL and try again.
                    </span>
                  </motion.div>
                )}

                <div className="pt-3 border-t border-gray-200">
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-xs text-blue-900">
                      <strong>Current endpoint:</strong> {apiEndpoint || 'Not configured'}
                    </p>
                    <p className="text-xs text-blue-700 mt-1">
                      You can also set this via environment variable: <code className="bg-blue-100 px-1 rounded">VITE_API_BASE_URL</code>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security & Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447] flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security & Privacy
              </CardTitle>
              <CardDescription>Manage your security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => toast.success("Password change form opened")}
                >
                  Change Password
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => toast.success("Two-factor authentication setup initiated")}
                >
                  Two-Factor Authentication
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => {
                    toast.success("Preparing your data export...");
                    setTimeout(() => {
                      toast.info("Data export ready for download (JSON format)");
                    }, 1500);
                  }}
                >
                  Download My Data
                </Button>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="bg-gradient-to-br from-[#A5D7E8]/20 to-[#19376D]/10 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-[#19376D] flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-[#0B2447] mb-1">Your Data is Secure</p>
                      <p className="text-gray-600 text-xs">
                        All documents are encrypted end-to-end. We never share your data with third parties. 
                        Documents are automatically deleted after 30 days unless you choose to save them.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] px-8 shadow-lg"
                onClick={handleSave}
              >
                Save Changes
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="border-[#19376D]/30 hover:border-[#19376D]">
                Cancel
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
