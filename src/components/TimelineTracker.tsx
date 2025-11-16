import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Calendar,
  Download,
  Clock,
  AlertCircle,
  CheckCircle2,
  Bell,
} from "lucide-react";
import { toast } from "sonner";

const keyDates = [
  {
    id: 1,
    title: "Contract Start Date",
    date: "December 1, 2025",
    type: "start",
    description: "Employment begins with probationary period",
    daysFromNow: 27,
    status: "upcoming",
  },
  {
    id: 2,
    title: "Probation End",
    date: "March 1, 2026",
    type: "milestone",
    description: "90-day probationary period concludes",
    daysFromNow: 117,
    status: "upcoming",
  },
  {
    id: 3,
    title: "First Performance Review",
    date: "March 15, 2026",
    type: "review",
    description: "Quarterly performance review and compensation adjustment",
    daysFromNow: 131,
    status: "upcoming",
  },
  {
    id: 4,
    title: "Benefits Enrollment Deadline",
    date: "December 15, 2025",
    type: "deadline",
    description: "Last day to enroll in health insurance and 401k",
    daysFromNow: 41,
    status: "urgent",
  },
  {
    id: 5,
    title: "Annual Review Date",
    date: "December 1, 2026",
    type: "review",
    description:
      "Annual performance review and salary adjustment consideration",
    daysFromNow: 392,
    status: "upcoming",
  },
  {
    id: 6,
    title: "Contract Renewal Date",
    date: "December 1, 2027",
    type: "renewal",
    description: "Contract expiration and renewal discussion",
    daysFromNow: 757,
    status: "future",
  },
];

export function TimelineTracker() {
  const [selectedDate, setSelectedDate] = useState(keyDates[0]);
  const [reminders, setReminders] = useState<number[]>([]);
  const [addedToCalendar, setAddedToCalendar] = useState<number[]>([]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "start":
        return "bg-blue-500";
      case "milestone":
        return "bg-purple-500";
      case "review":
        return "bg-indigo-500";
      case "deadline":
        return "bg-red-500";
      case "renewal":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "deadline":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <CheckCircle2 className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "urgent":
        return (
          <Badge className="bg-red-100 text-red-800 border-red-300">
            Urgent
          </Badge>
        );
      case "upcoming":
        return (
          <Badge className="bg-blue-100 text-blue-800 border-blue-300">
            Upcoming
          </Badge>
        );
      case "future":
        return (
          <Badge className="bg-gray-100 text-gray-800 border-gray-300">
            Future
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleExportCalendar = (type: "google" | "outlook") => {
    const calendarData = keyDates
      .map((date) => `${date.title} - ${date.date}: ${date.description}`)
      .join("\n");

    // Create downloadable .ics file content
    const icsContent = keyDates
      .map(
        (date) => `
BEGIN:VEVENT
SUMMARY:${date.title}
DTSTART:${date.date.replace(/\s/g, "").replace(/,/g, "")}
DESCRIPTION:${date.description}
STATUS:CONFIRMED
END:VEVENT
    `
      )
      .join("");

    toast.success(
      `Exporting ${keyDates.length} events to ${
        type === "google" ? "Google" : "Outlook"
      } Calendar`
    );
    toast.info("Calendar file ready for download");
  };

  const handleAddToCalendar = (dateId: number) => {
    if (addedToCalendar.includes(dateId)) {
      toast.info("Already added to calendar");
      return;
    }

    setAddedToCalendar([...addedToCalendar, dateId]);
    toast.success("Event added to calendar successfully!");
  };

  const handleSetReminder = (dateId: number) => {
    if (reminders.includes(dateId)) {
      setReminders(reminders.filter((id) => id !== dateId));
      toast.success("Reminder removed");
    } else {
      setReminders([...reminders, dateId]);
      toast.success(
        "Reminder set! You'll be notified 24 hours before this event."
      );
    }
  };

  const sortedDates = [...keyDates].sort(
    (a, b) => a.daysFromNow - b.daysFromNow
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-2xl text-[#0B2447] mb-2">Timeline Tracker</h2>
          <p className="text-gray-600">
            Key dates and deadlines from your contract
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => handleExportCalendar("google")}
            className="border-[#19376D]/30 hover:border-[#19376D]"
          >
            <Calendar className="mr-2 h-4 w-4" />
            Google Calendar
          </Button>
          <Button
            variant="outline"
            onClick={() => handleExportCalendar("outlook")}
            className="border-[#19376D]/30 hover:border-[#19376D]"
          >
            <Download className="mr-2 h-4 w-4" />
            Outlook
          </Button>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Timeline Visualization */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#A5D7E8]" />
                  Contract Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0B2447] via-[#19376D] to-[#A5D7E8]" />

                  {/* Timeline Items */}
                  <div className="space-y-8">
                    {sortedDates.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="relative"
                      >
                        <button
                          onClick={() => setSelectedDate(item)}
                          className={`w-full text-left pl-16 transition-all duration-300 ${
                            selectedDate.id === item.id ? "scale-105" : ""
                          }`}
                        >
                          {/* Timeline Dot */}
                          <motion.div
                            className={`absolute left-3 w-6 h-6 rounded-full border-4 border-white shadow-lg ${getTypeColor(
                              item.type
                            )}`}
                            whileHover={{ scale: 1.2 }}
                            animate={
                              selectedDate.id === item.id
                                ? {
                                    boxShadow: [
                                      "0 0 0 0 rgba(11, 36, 71, 0.4)",
                                      "0 0 0 10px rgba(11, 36, 71, 0)",
                                      "0 0 0 0 rgba(11, 36, 71, 0)",
                                    ],
                                  }
                                : {}
                            }
                            transition={{
                              duration: 2,
                              repeat:
                                selectedDate.id === item.id ? Infinity : 0,
                            }}
                          >
                            <div className="absolute inset-0 flex items-center justify-center text-white">
                              {getTypeIcon(item.type)}
                            </div>
                          </motion.div>

                          <Card
                            className={`border-2 ${
                              selectedDate.id === item.id
                                ? "border-[#19376D] bg-[#A5D7E8]/10 shadow-lg"
                                : "border-[#A5D7E8]/30 hover:border-[#A5D7E8]"
                            }`}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="text-sm text-[#0B2447]">
                                  {item.title}
                                </h3>
                                <div className="flex items-center gap-2">
                                  {reminders.includes(item.id) && (
                                    <motion.div
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      className="text-[#19376D]"
                                    >
                                      <Bell className="h-4 w-4 fill-current" />
                                    </motion.div>
                                  )}
                                  {addedToCalendar.includes(item.id) && (
                                    <motion.div
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      className="text-green-600"
                                    >
                                      <CheckCircle2 className="h-4 w-4" />
                                    </motion.div>
                                  )}
                                  {getStatusBadge(item.status)}
                                </div>
                              </div>
                              <p className="text-xs text-gray-600 mb-2">
                                {item.description}
                              </p>
                              <div className="flex items-center gap-4 text-xs">
                                <div className="flex items-center gap-1 text-[#19376D]">
                                  <Calendar className="h-3 w-3" />
                                  <span>{item.date}</span>
                                </div>
                                <div className="flex items-center gap-1 text-gray-600">
                                  <Clock className="h-3 w-3" />
                                  <span>{item.daysFromNow} days from now</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Selected Date Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-lg text-[#0B2447]">
                Selected Event
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                key={selectedDate.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-4">
                  <h3 className="text-lg text-[#0B2447] mb-2">
                    {selectedDate.title}
                  </h3>
                  {getStatusBadge(selectedDate.status)}
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-[#A5D7E8]/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="h-4 w-4 text-[#19376D]" />
                      <span className="text-xs text-gray-600">Date</span>
                    </div>
                    <p className="text-sm text-[#0B2447]">
                      {selectedDate.date}
                    </p>
                  </div>

                  <div className="p-3 bg-[#A5D7E8]/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="h-4 w-4 text-[#19376D]" />
                      <span className="text-xs text-gray-600">Time Until</span>
                    </div>
                    <p className="text-sm text-[#0B2447]">
                      {selectedDate.daysFromNow} days
                    </p>
                  </div>

                  <div className="p-3 bg-[#A5D7E8]/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertCircle className="h-4 w-4 text-[#19376D]" />
                      <span className="text-xs text-gray-600">Description</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      {selectedDate.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <Button
                    className="w-full bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447]"
                    onClick={() => handleAddToCalendar(selectedDate.id)}
                    disabled={addedToCalendar.includes(selectedDate.id)}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {addedToCalendar.includes(selectedDate.id)
                      ? "Added to Calendar ✓"
                      : "Add to Calendar"}
                  </Button>
                  <Button
                    variant="outline"
                    className={`w-full ${
                      reminders.includes(selectedDate.id)
                        ? "border-[#19376D] bg-[#A5D7E8]/10"
                        : "border-[#19376D]/30 hover:border-[#19376D]"
                    }`}
                    onClick={() => handleSetReminder(selectedDate.id)}
                  >
                    <Bell
                      className={`mr-2 h-4 w-4 ${
                        reminders.includes(selectedDate.id)
                          ? "fill-current"
                          : ""
                      }`}
                    />
                    {reminders.includes(selectedDate.id)
                      ? "Reminder Set ✓"
                      : "Set Reminder"}
                  </Button>
                </div>
              </motion.div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-lg text-[#0B2447]">
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                <span className="text-sm text-gray-700">Urgent Events</span>
                <span className="text-lg text-red-600">
                  {keyDates.filter((d) => d.status === "urgent").length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <span className="text-sm text-gray-700">Upcoming Events</span>
                <span className="text-lg text-blue-600">
                  {keyDates.filter((d) => d.status === "upcoming").length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <span className="text-sm text-gray-700">Total Events</span>
                <span className="text-lg text-[#0B2447]">
                  {keyDates.length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                <span className="text-sm text-gray-700">Reminders Active</span>
                <span className="text-lg text-green-600">
                  {reminders.length}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="border-2 border-[#A5D7E8]/30 bg-gradient-to-br from-[#A5D7E8]/10 to-white">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-[#19376D] flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-[#0B2447] mb-2">Timeline Insights</p>
                <p className="text-gray-600 text-xs leading-relaxed">
                  You have one urgent deadline coming up in 41 days (Benefits
                  Enrollment). Make sure to complete your enrollment before
                  December 15, 2025. Your first performance review is scheduled
                  for March 15, 2026, giving you time to demonstrate your value
                  after the probationary period ends.
                  {reminders.length > 0 &&
                    ` You have ${reminders.length} reminder${
                      reminders.length > 1 ? "s" : ""
                    } active.`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
