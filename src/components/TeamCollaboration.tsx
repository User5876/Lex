import { useState } from "react";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import {
  Users,
  Link2,
  Mail,
  MessageSquare,
  Eye,
  Edit,
  Trash2,
  Plus,
  Copy,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const initialTeamMembers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.j@lawfirm.com",
    role: "Senior Attorney",
    status: "active",
    permissions: "edit",
    lastActive: "2 hours ago",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "m.chen@lawfirm.com",
    role: "Associate",
    status: "active",
    permissions: "view",
    lastActive: "1 day ago",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@startup.com",
    role: "Legal Counsel",
    status: "pending",
    permissions: "edit",
    lastActive: "Never",
  },
];

const initialComments = [
  {
    id: 1,
    author: "Sarah Johnson",
    content:
      "The non-compete clause seems overly restrictive. I recommend reducing the radius to 25 miles.",
    timestamp: "2 hours ago",
    section: "Non-Compete Clause",
  },
  {
    id: 2,
    author: "Michael Chen",
    content:
      "Agreed. Also, the IP assignment should clarify 'work-related inventions' more explicitly.",
    timestamp: "1 hour ago",
    section: "Intellectual Property",
  },
  {
    id: 3,
    author: "You",
    content:
      "Good points. I'll draft revised versions of both sections for review.",
    timestamp: "30 minutes ago",
    section: "General",
  },
];

export function TeamCollaboration() {
  const [teamMembers, setTeamMembers] = useState(initialTeamMembers);
  const [comments, setComments] = useState(initialComments);
  const [inviteEmail, setInviteEmail] = useState("");
  const [newComment, setNewComment] = useState("");
  const [shareLink] = useState("https://lexisummarize.ai/share/abc123xyz");
  const [sharePermission, setSharePermission] = useState("view");

  const handleInvite = () => {
    if (!inviteEmail) {
      toast.error("Please enter an email address");
      return;
    }

    if (teamMembers.some((m) => m.email === inviteEmail)) {
      toast.error("This user is already a team member");
      return;
    }

    const newMember = {
      id: teamMembers.length + 1,
      name: inviteEmail
        .split("@")[0]
        .replace(/[._]/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase()),
      email: inviteEmail,
      role: "Viewer",
      status: "pending" as const,
      permissions: "view" as const,
      lastActive: "Never",
    };

    setTeamMembers([...teamMembers, newMember]);
    toast.success(`Invitation sent to ${inviteEmail}`);
    setInviteEmail("");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      toast.success("Share link copied to clipboard!");
    } catch (error) {
      toast.error("Unable to copy. Please copy manually.");
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim()) {
      toast.error("Please enter a comment");
      return;
    }

    const comment = {
      id: comments.length + 1,
      author: "You",
      content: newComment,
      timestamp: "Just now",
      section: "General",
    };

    setComments([...comments, comment]);
    toast.success("Comment added successfully!");
    setNewComment("");
  };

  const handleRemoveMember = (memberId: number) => {
    const member = teamMembers.find((m) => m.id === memberId);
    if (member) {
      setTeamMembers(teamMembers.filter((m) => m.id !== memberId));
      toast.success(`${member.name} removed from team`);
    }
  };

  const handleEmailMember = (member: (typeof teamMembers)[0]) => {
    toast.success(`Opening email client for ${member.email}`);
    // In a real app, this would open the user's email client
    window.location.href = `mailto:${member.email}?subject=LexiSummarize Collaboration`;
  };

  const handleTogglePermission = (memberId: number) => {
    setTeamMembers(
      teamMembers.map((member) => {
        if (member.id === memberId) {
          const newPermission = member.permissions === "edit" ? "view" : "edit";
          toast.success(
            `${member.name}'s permission changed to ${newPermission}`
          );
          return { ...member, permissions: newPermission as "edit" | "view" };
        }
        return member;
      })
    );
  };

  const getRoleColor = (role: string) => {
    if (role.includes("Senior") || role.includes("Lead"))
      return "bg-purple-100 text-purple-800 border-purple-300";
    if (role.includes("Associate") || role.includes("Junior"))
      return "bg-blue-100 text-blue-800 border-blue-300";
    return "bg-green-100 text-green-800 border-green-300";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "inactive":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-2xl text-[#0B2447] mb-2">Team Collaboration</h2>
          <p className="text-gray-600">
            Work together on legal documents in real-time
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handleCopyLink}
            variant="outline"
            className="border-[#19376D]/30 hover:border-[#19376D]"
          >
            <Link2 className="mr-2 h-4 w-4" />
            Copy Link
          </Button>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Team Members */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Users className="h-5 w-5 text-[#A5D7E8]" />
                  Team Members ({teamMembers.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Invite New Member */}
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Enter email address..."
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleInvite()}
                    className="border-[#19376D]/30 focus:border-[#19376D]"
                  />
                  <Button
                    onClick={handleInvite}
                    className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] shrink-0"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Invite
                  </Button>
                </div>

                {/* Member List */}
                <div className="space-y-3">
                  {teamMembers.map((member, index) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Card className="border-2 border-[#A5D7E8]/20 hover:border-[#A5D7E8] transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <Avatar className="h-12 w-12 bg-gradient-to-br from-[#0B2447] to-[#19376D]">
                              <AvatarFallback className="text-white">
                                {member.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="text-sm text-[#0B2447]">
                                  {member.name}
                                </h3>
                                <div
                                  className={`w-2 h-2 rounded-full ${getStatusColor(
                                    member.status
                                  )}`}
                                />
                              </div>
                              <p className="text-xs text-gray-600 truncate">
                                {member.email}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge
                                  className={`text-xs ${getRoleColor(
                                    member.role
                                  )}`}
                                >
                                  {member.role}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className="text-xs cursor-pointer hover:bg-gray-100"
                                  onClick={() =>
                                    handleTogglePermission(member.id)
                                  }
                                >
                                  {member.permissions === "edit" ? (
                                    <>
                                      <Edit className="h-3 w-3 mr-1" />
                                      Can Edit
                                    </>
                                  ) : (
                                    <>
                                      <Eye className="h-3 w-3 mr-1" />
                                      View Only
                                    </>
                                  )}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <span className="text-xs text-gray-500">
                                {member.lastActive}
                              </span>
                              <div className="flex gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={() => handleEmailMember(member)}
                                >
                                  <Mail className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                  onClick={() => handleRemoveMember(member.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Comments Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader>
                <CardTitle className="text-xl text-[#0B2447] flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Discussion ({comments.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ScrollArea className="h-[300px] pr-4">
                  <div className="space-y-4">
                    {comments.map((comment, index) => (
                      <motion.div
                        key={comment.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <div className="flex items-start gap-3">
                          <Avatar className="h-8 w-8 bg-gradient-to-br from-[#0B2447] to-[#19376D]">
                            <AvatarFallback className="text-white text-xs">
                              {comment.author
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm text-[#0B2447]">
                                {comment.author}
                              </span>
                              <span className="text-xs text-gray-500">
                                {comment.timestamp}
                              </span>
                            </div>
                            <Badge variant="outline" className="text-xs mb-2">
                              {comment.section}
                            </Badge>
                            <p className="text-sm text-gray-700 leading-relaxed">
                              {comment.content}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <Input
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAddComment()}
                    className="border-[#19376D]/30 focus:border-[#19376D]"
                  />
                  <Button
                    onClick={handleAddComment}
                    className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] shrink-0"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Comment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Activity & Share */}
        <div className="space-y-6">
          {/* Share Link */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447]">
                  Share Document
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-[#A5D7E8]/10 border-2 border-[#19376D]/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Link2 className="h-4 w-4 text-[#19376D]" />
                    <span className="text-xs text-gray-600">Share Link</span>
                  </div>
                  <p className="text-xs text-gray-800 break-all mb-3">
                    {shareLink}
                  </p>
                  <Button
                    onClick={handleCopyLink}
                    variant="outline"
                    size="sm"
                    className="w-full border-[#19376D]/30 hover:border-[#19376D]"
                  >
                    <Copy className="mr-2 h-3 w-3" />
                    Copy Link
                  </Button>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-gray-600">Access Control</p>
                  <Select
                    value={sharePermission}
                    onValueChange={(val) => {
                      setSharePermission(val);
                      toast.success(
                        `Share permission changed to: ${
                          val === "edit" ? "Can Edit" : "View Only"
                        }`
                      );
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="view">
                        <div className="flex items-center gap-2">
                          <Eye className="h-3 w-3" />
                          <span>View Only</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="edit">
                        <div className="flex items-center gap-2">
                          <Edit className="h-3 w-3" />
                          <span>Can Edit</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Activity Log */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447]">
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {comments.map((comment, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-start gap-3 pb-3 border-b border-gray-200 last:border-0"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#19376D] mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-800">
                            <span className="text-[#0B2447]">
                              {comment.author}
                            </span>{" "}
                            commented on {comment.section}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {comment.timestamp}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30 bg-gradient-to-br from-[#A5D7E8]/10 to-white">
              <CardContent className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Team Members</span>
                  <span className="text-2xl text-[#0B2447]">
                    {teamMembers.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Total Comments</span>
                  <span className="text-2xl text-[#0B2447]">
                    {comments.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Active Now</span>
                  <span className="text-2xl text-green-600">
                    {teamMembers.filter((m) => m.status === "active").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Pending Invites</span>
                  <span className="text-2xl text-yellow-600">
                    {teamMembers.filter((m) => m.status === "pending").length}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
