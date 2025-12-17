import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Eye,
    MessageCircle,
    Share2,
    ThumbsUp,
    Plus,
    MoreVertical,
    FileText,
    Users,
} from "lucide-react";

const BlogDashboard = () => {
    const stats = [
        {
            title: "Total Posts",
            value: "234",
            change: "+12 this month",
            icon: <FileText className="h-4 w-4 text-blue-600" />,
            bg: "bg-blue-100",
        },
        {
            title: "Total Views",
            value: "45.2k",
            change: "+2.4k this week",
            icon: <Eye className="h-4 w-4 text-green-600" />,
            bg: "bg-green-100",
        },
        {
            title: "Comments",
            value: "1,204",
            change: "+18% from last month",
            icon: <MessageCircle className="h-4 w-4 text-orange-600" />,
            bg: "bg-orange-100",
        },
        {
            title: "New Followers",
            value: "890",
            change: "+5% from yesterday",
            icon: <Users className="h-4 w-4 text-purple-600" />,
            bg: "bg-purple-100",
        },
    ];

    const posts = [
        {
            id: 1,
            title: "The Future of Web Development in 2024",
            excerpt:
                "Explore the latest trends and technologies shaping the future of web development...",
            author: {
                name: "John Doe",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
            },
            date: "12 Dec 2023",
            cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdlYiUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww",
            status: "Published",
            likes: "1.2k",
            comments: "45",
            shares: "23",
        },
        {
            id: 2,
            title: "Mastering React Hooks: A Comprehensive Guide",
            excerpt:
                "Dive deep into React Hooks and learn how to write cleaner and more efficient code...",
            author: {
                name: "Sarah Smith",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
            },
            date: "10 Dec 2023",
            cover: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVhY3Rqc3xlbnwwfHwwfHx8MA%3D%3D",
            status: "Published",
            likes: "850",
            comments: "32",
            shares: "15",
        },
        {
            id: 3,
            title: "UI/UX Design Principles for Beginners",
            excerpt:
                "Learn the fundamental principles of UI/UX design and create stunning user interfaces...",
            author: {
                name: "Michael Brown",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
            },
            date: "08 Dec 2023",
            cover: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dWklMjB1eHxlbnwwfHwwfHx8MA%3D%3D",
            status: "Draft",
            likes: "0",
            comments: "0",
            shares: "0",
        },
        {
            id: 4,
            title: "10 Tips for Remote Work Productivity",
            excerpt:
                "Stay productive and maintain a healthy work-life balance while working remotely...",
            author: {
                name: "Emily Davis",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
            },
            date: "05 Dec 2023",
            cover: "https://images.unsplash.com/photo-1593642532400-2682810df593?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVtb3RlJTIwd29ya3xlbnwwfHwwfHx8MA%3D%3D",
            status: "Published",
            likes: "2.5k",
            comments: "120",
            shares: "85",
        },
    ];

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Blog Posts</h2>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> New Post
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <CardContent className="p-6 flex items-center space-x-4">
                            <div className={`p-3 rounded-full ${stat.bg}`}>{stat.icon}</div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    {stat.title}
                                </p>
                                <h3 className="text-2xl font-bold">{stat.value}</h3>
                                <p className="text-xs text-muted-foreground">{stat.change}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Blog Posts Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {posts.map((post) => (
                    <Card key={post.id} className="overflow-hidden flex flex-col">
                        <div className="relative h-48">
                            <img
                                src={post.cover}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2 right-2">
                                <Badge
                                    className={
                                        post.status === "Published"
                                            ? "bg-green-500"
                                            : "bg-yellow-500"
                                    }
                                >
                                    {post.status}
                                </Badge>
                            </div>
                        </div>
                        <CardContent className="p-4 flex-1 flex flex-col">
                            <div className="flex items-center justify-between mb-2">
                                <div className="text-xs text-muted-foreground">{post.date}</div>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </div>
                            <h3 className="font-bold text-lg mb-2 line-clamp-2">
                                {post.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                                {post.excerpt}
                            </p>
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                                <div className="flex items-center space-x-2">
                                    <Avatar className="h-6 w-6">
                                        <AvatarImage src={post.author.avatar} />
                                        <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <span className="text-xs font-medium">
                                        {post.author.name}
                                    </span>
                                </div>
                                <div className="flex items-center space-x-3 text-muted-foreground">
                                    <div className="flex items-center space-x-1">
                                        <ThumbsUp className="h-3 w-3" />
                                        <span className="text-xs">{post.likes}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <MessageCircle className="h-3 w-3" />
                                        <span className="text-xs">{post.comments}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <Share2 className="h-3 w-3" />
                                        <span className="text-xs">{post.shares}</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default BlogDashboard;
