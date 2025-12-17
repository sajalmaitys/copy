import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    MoreHorizontal,
    Plus,
    Search,
    Edit,
    Trash2,
    UserCheck,
    UserX,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const UserDashboard = () => {
    const users = [
        {
            id: 1,
            name: "Alice Johnson",
            email: "alice@example.com",
            role: "Admin",
            status: "Active",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
        },
        {
            id: 2,
            name: "Bob Smith",
            email: "bob@example.com",
            role: "Editor",
            status: "Active",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
        },
        {
            id: 3,
            name: "Charlie Brown",
            email: "charlie@example.com",
            role: "User",
            status: "Banned",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie",
        },
        {
            id: 4,
            name: "Diana Prince",
            email: "diana@example.com",
            role: "User",
            status: "Pending",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Diana",
        },
        {
            id: 5,
            name: "Evan Wright",
            email: "evan@example.com",
            role: "Editor",
            status: "Active",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Evan",
        },
        {
            id: 6,
            name: "Fiona Gallagher",
            email: "fiona@example.com",
            role: "User",
            status: "Active",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fiona",
        },
        {
            id: 7,
            name: "George Martin",
            email: "george@example.com",
            role: "User",
            status: "Banned",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=George",
        },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "Active":
                return <Badge className="bg-green-500">Active</Badge>;
            case "Banned":
                return <Badge variant="destructive">Banned</Badge>;
            case "Pending":
                return <Badge className="bg-yellow-500">Pending</Badge>;
            default:
                return <Badge variant="secondary">{status}</Badge>;
        }
    };

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">User Management</h2>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> New User
                </Button>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <CardTitle>All Users</CardTitle>
                    <div className="relative w-64">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search users..." className="pl-8" />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center space-x-3">
                                            <Avatar>
                                                <AvatarImage src={user.avatar} />
                                                <AvatarFallback>{user.name[0]}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">{user.name}</div>
                                                <div className="text-xs text-muted-foreground">
                                                    {user.email}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{user.role}</TableCell>
                                    <TableCell>{getStatusBadge(user.status)}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>
                                                    <Edit className="mr-2 h-4 w-4" /> Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    {user.status === "Banned" ? (
                                                        <>
                                                            <UserCheck className="mr-2 h-4 w-4" /> Activate
                                                        </>
                                                    ) : (
                                                        <>
                                                            <UserX className="mr-2 h-4 w-4" /> Ban
                                                        </>
                                                    )}
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-red-600">
                                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default UserDashboard;
