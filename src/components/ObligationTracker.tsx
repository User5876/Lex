import { useState } from "react";
import { motion } from "motion/react";
import {
  Calendar,
  Clock,
  Bell,
  BellOff,
  CheckCircle2,
  AlertTriangle,
  CalendarDays,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Switch } from "./ui/switch";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { toast } from "sonner";

interface Obligation {
  id: number;
  title: string;
  type:
    | "renewal"
    | "termination"
    | "notice"
    | "payment"
    | "review"
    | "deadline";
  date: Date;
  description: string;
  document: string;
  priority: "high" | "medium" | "low";
  reminderEnabled: boolean;
  daysUntil: number;
}

const mockObligations: Obligation[] = [
  {
    id: 1,
    title: "Contract Renewal Notice Required",
    type: "notice",
    date: new Date(2025, 10, 30), // Nov 30, 2025
    description: "30-day notice required before contract renewal deadline",
    document: "Employment_Contract.pdf",
    priority: "high",
    reminderEnabled: true,
    daysUntil: 16,
  },
  {
    id: 2,
    title: "Annual Contract Renewal",
    type: "renewal",
    date: new Date(2025, 11, 31), // Dec 31, 2025
    description: "Employment contract automatic renewal unless notice given",
    document: "Employment_Contract.pdf",
    priority: "high",
    reminderEnabled: true,
    daysUntil: 47,
  },
  {
    id: 3,
    title: "Quarterly Performance Review",
    type: "review",
    date: new Date(2025, 11, 15), // Dec 15, 2025
    description: "Performance review and salary adjustment consideration",
    document: "Employment_Contract.pdf",
    priority: "medium",
    reminderEnabled: true,
    daysUntil: 31,
  },
  {
    id: 4,
    title: "NDA Expiration",
    type: "termination",
    date: new Date(2026, 2, 1), // Mar 1, 2026
    description:
      "Non-disclosure agreement expires, new agreement needed for continued work",
    document: "NDA_Agreement.pdf",
    priority: "medium",
    reminderEnabled: false,
    daysUntil: 107,
  },
  {
    id: 5,
    title: "Equity Vesting Milestone",
    type: "deadline",
    date: new Date(2025, 11, 1), // Dec 1, 2025
    description: "First year cliff - 2,500 stock options vest",
    document: "Employment_Contract.pdf",
    priority: "low",
    reminderEnabled: true,
    daysUntil: 17,
  },
  {
    id: 6,
    title: "Insurance Premium Payment",
    type: "payment",
    date: new Date(2025, 10, 25), // Nov 25, 2025
    description: "Monthly health insurance premium deduction",
    document: "Benefits_Package.pdf",
    priority: "medium",
    reminderEnabled: true,
    daysUntil: 11,
  },
];

export function ObligationTracker() {
  const [obligations, setObligations] = useState<Obligation[]>(mockObligations);
  const [view, setView] = useState<"timeline" | "calendar">("timeline");
  const [filterType, setFilterType] = useState<"all" | Obligation["type"]>(
    "all"
  );
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );

  const toggleReminder = (id: number) => {
    setObligations((prev) =>
      prev.map((ob) =>
        ob.id === id ? { ...ob, reminderEnabled: !ob.reminderEnabled } : ob
      )
    );
    const obligation = obligations.find((ob) => ob.id === id);
    if (obligation) {
      toast.success(
        obligation.reminderEnabled ? "Reminder disabled" : "Reminder enabled"
      );
    }
  };

  const filteredObligations =
    filterType === "all"
      ? obligations
      : obligations.filter((ob) => ob.type === filterType);

  const sortedObligations = [...filteredObligations].sort(
    (a, b) => a.date.getTime() - b.date.getTime()
  );

  const upcomingCount = obligations.filter((ob) => ob.daysUntil <= 30).length;
  const highPriorityCount = obligations.filter(
    (ob) => ob.priority === "high"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl text-[#0B2447] mb-2">
            Obligation & Deadline Tracker
          </h1>
          <p className="text-gray-600">
            Track key dates, renewals, and obligations from your legal documents
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                    <CalendarDays className="h-6 w-6 text-[#A5D7E8]" />
                  </div>
                  <div>
                    <p className="text-2xl text-[#0B2447]">
                      {obligations.length}
                    </p>
                    <p className="text-sm text-gray-600">Total Obligations</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-2 border-yellow-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-2xl text-yellow-600">{upcomingCount}</p>
                    <p className="text-sm text-gray-600">Due Within 30 Days</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-2 border-red-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl text-red-600">{highPriorityCount}</p>
                    <p className="text-sm text-gray-600">High Priority</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant={view === "timeline" ? "default" : "outline"}
                onClick={() => setView("timeline")}
                className={
                  view === "timeline"
                    ? "bg-gradient-to-r from-[#0B2447] to-[#19376D]"
                    : ""
                }
              >
                <Clock className="mr-2 h-4 w-4" />
                Timeline View
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                variant={view === "calendar" ? "default" : "outline"}
                onClick={() => setView("calendar")}
                className={
                  view === "calendar"
                    ? "bg-gradient-to-r from-[#0B2447] to-[#19376D]"
                    : ""
                }
              >
                <Calendar className="mr-2 h-4 w-4" />
                Calendar View
              </Button>
            </motion.div>
          </div>

          {/* Filter Dropdown */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700"
            >
              <option value="all">All Types</option>
              <option value="renewal">Renewal</option>
              <option value="termination">Termination</option>
              <option value="notice">Notice</option>
              <option value="payment">Payment</option>
              <option value="review">Review</option>
              <option value="deadline">Deadline</option>
            </select>
          </div>
        </div>

        {view === "timeline" ? (
          /* Timeline View */
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447]">
                  Upcoming Obligations Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-4">
                    {sortedObligations.map((obligation, index) => (
                      <motion.div
                        key={obligation.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.01, x: 4 }}
                        className="flex gap-4 p-4 bg-gray-50 rounded-lg border-2 border-transparent hover:border-[#A5D7E8]/50 transition-all"
                      >
                        {/* Timeline Indicator */}
                        <div className="flex flex-col items-center gap-2">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              obligation.priority === "high"
                                ? "bg-red-100"
                                : obligation.priority === "medium"
                                ? "bg-yellow-100"
                                : "bg-green-100"
                            }`}
                          >
                            {obligation.type === "renewal" && (
                              <Calendar
                                className={`h-6 w-6 ${
                                  obligation.priority === "high"
                                    ? "text-red-600"
                                    : obligation.priority === "medium"
                                    ? "text-yellow-600"
                                    : "text-green-600"
                                }`}
                              />
                            )}
                            {obligation.type === "notice" && (
                              <Bell
                                className={`h-6 w-6 ${
                                  obligation.priority === "high"
                                    ? "text-red-600"
                                    : obligation.priority === "medium"
                                    ? "text-yellow-600"
                                    : "text-green-600"
                                }`}
                              />
                            )}
                            {obligation.type === "deadline" && (
                              <Clock
                                className={`h-6 w-6 ${
                                  obligation.priority === "high"
                                    ? "text-red-600"
                                    : obligation.priority === "medium"
                                    ? "text-yellow-600"
                                    : "text-green-600"
                                }`}
                              />
                            )}
                            {obligation.type === "payment" && (
                              <CheckCircle2
                                className={`h-6 w-6 ${
                                  obligation.priority === "high"
                                    ? "text-red-600"
                                    : obligation.priority === "medium"
                                    ? "text-yellow-600"
                                    : "text-green-600"
                                }`}
                              />
                            )}
                            {obligation.type === "review" && (
                              <CalendarDays
                                className={`h-6 w-6 ${
                                  obligation.priority === "high"
                                    ? "text-red-600"
                                    : obligation.priority === "medium"
                                    ? "text-yellow-600"
                                    : "text-green-600"
                                }`}
                              />
                            )}
                            {obligation.type === "termination" && (
                              <AlertTriangle
                                className={`h-6 w-6 ${
                                  obligation.priority === "high"
                                    ? "text-red-600"
                                    : obligation.priority === "medium"
                                    ? "text-yellow-600"
                                    : "text-green-600"
                                }`}
                              />
                            )}
                          </div>
                          <div className="text-xs text-center">
                            <p className="text-gray-500">
                              {obligation.daysUntil} days
                            </p>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-sm text-[#0B2447] mb-1">
                                {obligation.title}
                              </h3>
                              <p className="text-xs text-gray-600">
                                {obligation.description}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={
                                  obligation.priority === "high"
                                    ? "destructive"
                                    : obligation.priority === "medium"
                                    ? "secondary"
                                    : "outline"
                                }
                                className="text-xs"
                              >
                                {obligation.priority}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {obligation.type}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center gap-4">
                              <span>📄 {obligation.document}</span>
                              <span>
                                📅{" "}
                                {obligation.date.toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-xs">
                                {obligation.reminderEnabled
                                  ? "Reminder On"
                                  : "Reminder Off"}
                              </span>
                              <Switch
                                checked={obligation.reminderEnabled}
                                onCheckedChange={() =>
                                  toggleReminder(obligation.id)
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          /* Calendar View */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid md:grid-cols-3 gap-6"
          >
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447]">
                  Calendar View
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CalendarComponent
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-gray-600">Legend:</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="destructive" className="text-xs">
                      High Priority
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Medium Priority
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Low Priority
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447]">
                  {selectedDate
                    ? selectedDate.toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Select a date"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <div className="space-y-3">
                    {sortedObligations
                      .filter(
                        (ob) =>
                          selectedDate &&
                          ob.date.toDateString() === selectedDate.toDateString()
                      )
                      .map((obligation) => (
                        <div
                          key={obligation.id}
                          className="p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="outline" className="text-xs">
                              {obligation.type}
                            </Badge>
                            <Badge
                              variant={
                                obligation.priority === "high"
                                  ? "destructive"
                                  : "secondary"
                              }
                              className="text-xs"
                            >
                              {obligation.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-[#0B2447] mb-1">
                            {obligation.title}
                          </p>
                          <p className="text-xs text-gray-600">
                            {obligation.description}
                          </p>
                        </div>
                      ))}
                    {selectedDate &&
                      sortedObligations.filter(
                        (ob) =>
                          ob.date.toDateString() === selectedDate.toDateString()
                      ).length === 0 && (
                        <p className="text-sm text-gray-500 text-center py-8">
                          No obligations on this date
                        </p>
                      )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
