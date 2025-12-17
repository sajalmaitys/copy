import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
    Inbox,
    Send,
    File,
    Trash2,
    AlertCircle,
    Star,
    Search,
    Plus,
    MoreVertical,
    Paperclip,
} from "lucide-react";

const MailDashboard = () => {
    const folders = [
        { name: "Inbox", icon: <Inbox className="h-4 w-4 mr-2" />, count: 12, active: true },
        { name: "Sent", icon: <Send className="h-4 w-4 mr-2" />, count: 0, active: false },
        { name: "Drafts", icon: <File className="h-4 w-4 mr-2" />, count: 2, active: false },
        { name: "Spam", icon: <AlertCircle className="h-4 w-4 mr-2" />, count: 1, active: false },
        { name: "Trash", icon: <Trash2 className="h-4 w-4 mr-2" />, count: 0, active: false },
    ];

    const labels = [
        { name: "Work", color: "bg-blue-500" },
        { name: "Personal", color: "bg-green-500" },
        { name: "Important", color: "bg-red-500" },
    ];

    const emails = [
        {
            id: 1,
            sender: "Alice Johnson",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
            subject: "Project Update: Q4 Goals",
            snippet: "Hi team, just wanted to share the latest updates on our Q4 goals...",
            date: "10:30 AM",
            read: false,
            starred: true,
            label: "Work",
        },
        {
            id: 2,
            sender: "Bob Smith",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
            subject: "Lunch meeting tomorrow?",
            snippet: "Hey, are you free for lunch tomorrow to discuss the new design?",
            date: "Yesterday",
            read: true,
            starred: false,
            label: "Personal",
        },
        {
            id: 3,
            sender: "Support Team",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Support",
            subject: "Ticket #12345 Resolved",
            snippet: "Your support ticket has been resolved. Please rate your experience.",
            date: "2 days ago",
            read: true,
            starred: false,
            label: "Important",
        },
        {
            id: 4,
            sender: "Marketing Newsletter",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marketing",
            subject: "Weekly Digest: Top Trends",
            snippet: "Check out the top trends in the industry this week...",
            date: "3 days ago",
            read: false,
            starred: false,
            label: "Work",
        },
        {
            id: 5,
            sender: "Charlie Brown",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie",
            subject: "Re: Meeting Notes",
            snippet: "Thanks for sending these over. I have a few comments...",
            date: "Last week",
            read: true,
            starred: true,
            label: "Work",
        },
    ];

    return (
        <div className="flex h-full bg-gray-50 min-h-screen">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
                <Button className="w-full mb-6">
                    <Plus className="mr-2 h-4 w-4" /> Compose
                </Button>

                <div className="space-y-1">
                    {folders.map((folder, index) => (
                        <div
                            key={index}
                            className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md cursor-pointer ${folder.active
                                    ? "bg-blue-50 text-blue-700"
                                    : "text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            <div className="flex items-center">
                                {folder.icon}
                                {folder.name}
                            </div>
                            {folder.count > 0 && (
                                <span className="text-xs font-semibold">{folder.count}</span>
                            )}
                        </div>
                    ))}
                </div>

                <Separator className="my-4" />

                <div className="space-y-1">
                    <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                        Labels
                    </h3>
                    {labels.map((label, index) => (
                        <div
                            key={index}
                            className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md cursor-pointer hover:bg-gray-100"
                        >
                            <span className={`w-2 h-2 rounded-full mr-3 ${label.color}`} />
                            {label.name}
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Toolbar */}
                <div className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-4">
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input placeholder="Search mail..." className="pl-10" />
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="icon">
                            <AlertCircle className="h-5 w-5 text-gray-500" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <Trash2 className="h-5 w-5 text-gray-500" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <MoreVertical className="h-5 w-5 text-gray-500" />
                        </Button>
                    </div>
                </div>

                {/* Email List */}
                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-2">
                        {emails.map((email) => (
                            <Card
                                key={email.id}
                                className={`cursor-pointer hover:shadow-md transition-shadow ${!email.read ? "bg-white" : "bg-gray-50"
                                    }`}
                            >
                                <CardContent className="p-4 flex items-center">
                                    <div className="mr-4">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className={email.starred ? "text-yellow-400" : "text-gray-300"}
                                        >
                                            <Star className="h-5 w-5 fill-current" />
                                        </Button>
                                    </div>
                                    <Avatar className="h-10 w-10 mr-4">
                                        <AvatarImage src={email.avatar} />
                                        <AvatarFallback>{email.sender[0]}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4
                                                className={`text-sm font-medium truncate ${!email.read ? "text-gray-900 font-bold" : "text-gray-700"
                                                    }`}
                                            >
                                                {email.sender}
                                            </h4>
                                            <span className="text-xs text-gray-500">{email.date}</span>
                                        </div>
                                        <h5
                                            className={`text-sm truncate mb-1 ${!email.read ? "text-gray-900 font-semibold" : "text-gray-600"
                                                }`}
                                        >
                                            {email.subject}
                                        </h5>
                                        <p className="text-xs text-gray-500 truncate">
                                            {email.snippet}
                                        </p>
                                    </div>
                                    {email.label && (
                                        <Badge
                                            variant="outline"
                                            className={`ml-4 ${email.label === "Work"
                                                    ? "text-blue-600 border-blue-200 bg-blue-50"
                                                    : email.label === "Personal"
                                                        ? "text-green-600 border-green-200 bg-green-50"
                                                        : "text-red-600 border-red-200 bg-red-50"
                                                }`}
                                        >
                                            {email.label}
                                        </Badge>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
};

export default MailDashboard;
