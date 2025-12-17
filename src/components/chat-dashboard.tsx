import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
    Search,
    Phone,
    Video,
    MoreVertical,
    Paperclip,
    Send,
    Smile,
    Image as ImageIcon,
    Mic,
} from "lucide-react";

const ChatDashboard = () => {
    const [activeContactId, setActiveContactId] = useState(1);
    const [messageInput, setMessageInput] = useState("");

    const contacts = [
        {
            id: 1,
            name: "Alice Johnson",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
            status: "online",
            lastMessage: "Sure, let's meet at 2 PM.",
            time: "10:30 AM",
            unread: 2,
        },
        {
            id: 2,
            name: "Bob Smith",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
            status: "offline",
            lastMessage: "Can you send me the file?",
            time: "Yesterday",
            unread: 0,
        },
        {
            id: 3,
            name: "Charlie Brown",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie",
            status: "busy",
            lastMessage: "I'll be late today.",
            time: "Yesterday",
            unread: 0,
        },
        {
            id: 4,
            name: "David Wilson",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
            status: "online",
            lastMessage: "Thanks for the help!",
            time: "2 days ago",
            unread: 0,
        },
        {
            id: 5,
            name: "Eva Green",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eva",
            status: "away",
            lastMessage: "See you soon.",
            time: "Last week",
            unread: 0,
        },
    ];

    const messages = [
        {
            id: 1,
            senderId: 1,
            text: "Hi there! How are you doing?",
            time: "10:00 AM",
            isMe: false,
        },
        {
            id: 2,
            senderId: 0, // Me
            text: "I'm doing great, thanks! How about you?",
            time: "10:05 AM",
            isMe: true,
        },
        {
            id: 3,
            senderId: 1,
            text: "Pretty good. Just working on the new project.",
            time: "10:10 AM",
            isMe: false,
        },
        {
            id: 4,
            senderId: 1,
            text: "Do you have time for a quick call?",
            time: "10:15 AM",
            isMe: false,
        },
        {
            id: 5,
            senderId: 0,
            text: "Sure, let's meet at 2 PM.",
            time: "10:30 AM",
            isMe: true,
        },
    ];

    const activeContact = contacts.find((c) => c.id === activeContactId);

    return (
        <div className="flex h-full bg-gray-50 min-h-screen overflow-hidden">
            {/* Sidebar - Contacts */}
            <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input placeholder="Search contacts..." className="pl-10" />
                    </div>
                </div>
                <ScrollArea className="flex-1">
                    <div className="p-2 space-y-1">
                        {contacts.map((contact) => (
                            <div
                                key={contact.id}
                                className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${activeContactId === contact.id
                                        ? "bg-blue-50"
                                        : "hover:bg-gray-100"
                                    }`}
                                onClick={() => setActiveContactId(contact.id)}
                            >
                                <div className="relative mr-3">
                                    <Avatar>
                                        <AvatarImage src={contact.avatar} />
                                        <AvatarFallback>{contact.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <span
                                        className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${contact.status === "online"
                                                ? "bg-green-500"
                                                : contact.status === "busy"
                                                    ? "bg-red-500"
                                                    : contact.status === "away"
                                                        ? "bg-yellow-500"
                                                        : "bg-gray-400"
                                            }`}
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <h4 className="font-semibold text-sm truncate">
                                            {contact.name}
                                        </h4>
                                        <span className="text-xs text-gray-500">{contact.time}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs text-gray-500 truncate">
                                            {contact.lastMessage}
                                        </p>
                                        {contact.unread > 0 && (
                                            <Badge className="h-5 w-5 rounded-full p-0 flex items-center justify-center bg-blue-500 text-white text-[10px]">
                                                {contact.unread}
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-gray-50">
                {activeContact ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
                            <div className="flex items-center">
                                <Avatar className="mr-3">
                                    <AvatarImage src={activeContact.avatar} />
                                    <AvatarFallback>{activeContact.name[0]}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        {activeContact.name}
                                    </h3>
                                    <p className="text-xs text-green-500 flex items-center">
                                        {activeContact.status === "online" ? "Online" : "Offline"}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Button variant="ghost" size="icon">
                                    <Phone className="h-5 w-5 text-gray-500" />
                                </Button>
                                <Button variant="ghost" size="icon">
                                    <Video className="h-5 w-5 text-gray-500" />
                                </Button>
                                <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-5 w-5 text-gray-500" />
                                </Button>
                            </div>
                        </div>

                        {/* Messages */}
                        <ScrollArea className="flex-1 p-6">
                            <div className="space-y-4">
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.isMe ? "justify-end" : "justify-start"
                                            }`}
                                    >
                                        <div
                                            className={`max-w-[70%] rounded-2xl px-4 py-3 ${msg.isMe
                                                    ? "bg-blue-500 text-white rounded-br-none"
                                                    : "bg-white text-gray-900 rounded-bl-none shadow-sm"
                                                }`}
                                        >
                                            <p className="text-sm">{msg.text}</p>
                                            <p
                                                className={`text-[10px] mt-1 text-right ${msg.isMe ? "text-blue-100" : "text-gray-400"
                                                    }`}
                                            >
                                                {msg.time}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>

                        {/* Input Area */}
                        <div className="p-4 bg-white border-t border-gray-200">
                            <div className="flex items-center space-x-2">
                                <Button variant="ghost" size="icon" className="text-gray-500">
                                    <Paperclip className="h-5 w-5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="text-gray-500">
                                    <ImageIcon className="h-5 w-5" />
                                </Button>
                                <div className="flex-1 relative">
                                    <Input
                                        placeholder="Type a message..."
                                        value={messageInput}
                                        onChange={(e) => setMessageInput(e.target.value)}
                                        className="pr-10 rounded-full bg-gray-100 border-none focus-visible:ring-1 focus-visible:ring-blue-500"
                                    />
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-500 hover:bg-transparent"
                                    >
                                        <Smile className="h-5 w-5" />
                                    </Button>
                                </div>
                                {messageInput.trim() ? (
                                    <Button
                                        size="icon"
                                        className="bg-blue-500 hover:bg-blue-600 rounded-full"
                                    >
                                        <Send className="h-4 w-4 text-white" />
                                    </Button>
                                ) : (
                                    <Button variant="ghost" size="icon" className="text-gray-500">
                                        <Mic className="h-5 w-5" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-400">
                        Select a contact to start chatting
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChatDashboard;
