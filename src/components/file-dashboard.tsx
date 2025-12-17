import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
    Folder,
    FileText,
    Image as ImageIcon,
    Music,
    Video,
    MoreVertical,
    Upload,
    HardDrive,
} from "lucide-react";

const FileDashboard = () => {
    const storageStats = {
        used: 45.5,
        total: 100,
        percentage: 45.5,
    };

    const folders = [
        { name: "Documents", files: 120, size: "1.2 GB", icon: <Folder className="h-10 w-10 text-blue-500" /> },
        { name: "Images", files: 543, size: "3.5 GB", icon: <ImageIcon className="h-10 w-10 text-purple-500" /> },
        { name: "Videos", files: 45, size: "12.4 GB", icon: <Video className="h-10 w-10 text-red-500" /> },
        { name: "Music", files: 210, size: "850 MB", icon: <Music className="h-10 w-10 text-green-500" /> },
    ];

    const recentFiles = [
        { name: "Project_Proposal.docx", type: "Document", size: "2.4 MB", date: "Today, 10:30 AM", icon: <FileText className="h-5 w-5 text-blue-500" /> },
        { name: "Design_Mockup.png", type: "Image", size: "5.1 MB", date: "Yesterday, 02:15 PM", icon: <ImageIcon className="h-5 w-5 text-purple-500" /> },
        { name: "Meeting_Recording.mp4", type: "Video", size: "150 MB", date: "23 Jun, 09:00 AM", icon: <Video className="h-5 w-5 text-red-500" /> },
        { name: "Financial_Report.xlsx", type: "Document", size: "1.2 MB", date: "21 Jun, 04:45 PM", icon: <FileText className="h-5 w-5 text-green-500" /> },
    ];

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">File Manager</h2>
                <Button>
                    <Upload className="mr-2 h-4 w-4" /> Upload File
                </Button>
            </div>

            {/* Storage Overview */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="p-3 bg-blue-100 rounded-full">
                            <HardDrive className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">Storage Overview</h3>
                            <p className="text-sm text-muted-foreground">
                                {storageStats.used} GB used of {storageStats.total} GB
                            </p>
                        </div>
                    </div>
                    <Progress value={storageStats.percentage} className="h-2" />
                </CardContent>
            </Card>

            {/* Folders */}
            <div>
                <h3 className="text-lg font-semibold mb-4">Folders</h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {folders.map((folder, index) => (
                        <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                            <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
                                {folder.icon}
                                <h4 className="font-medium">{folder.name}</h4>
                                <p className="text-xs text-muted-foreground">
                                    {folder.files} files • {folder.size}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Recent Files */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Files</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recentFiles.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-4">
                                    <div className="p-2 bg-gray-100 rounded-lg">
                                        {file.icon}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">{file.name}</p>
                                        <p className="text-xs text-muted-foreground">{file.type}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="text-right">
                                        <p className="text-sm font-medium">{file.size}</p>
                                        <p className="text-xs text-muted-foreground">{file.date}</p>
                                    </div>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default FileDashboard;
