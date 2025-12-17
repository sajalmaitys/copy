import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    CalendarCheck,
    CheckCircle,
    XCircle,
    LogOut,
    MoreHorizontal,
} from "lucide-react";

const BookingDashboard = () => {
    const stats = [
        {
            title: "Total Bookings",
            value: "1,240",
            change: "+12% from last month",
            icon: <CalendarCheck className="h-4 w-4 text-blue-600" />,
            bg: "bg-blue-100",
        },
        {
            title: "Check In",
            value: "84",
            change: "+5% from yesterday",
            icon: <CheckCircle className="h-4 w-4 text-green-600" />,
            bg: "bg-green-100",
        },
        {
            title: "Check Out",
            value: "32",
            change: "-2% from yesterday",
            icon: <LogOut className="h-4 w-4 text-orange-600" />,
            bg: "bg-orange-100",
        },
        {
            title: "Cancelled",
            value: "12",
            change: "+1% from last month",
            icon: <XCircle className="h-4 w-4 text-red-600" />,
            bg: "bg-red-100",
        },
    ];

    const bookings = [
        {
            id: "BK-001",
            customer: {
                name: "John Doe",
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
                email: "john@example.com",
            },
            roomType: "Deluxe Suite",
            checkIn: "12 Dec 2023",
            checkOut: "15 Dec 2023",
            status: "Confirmed",
            amount: "$450",
        },
        {
            id: "BK-002",
            customer: {
                name: "Sarah Smith",
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
                email: "sarah@example.com",
            },
            roomType: "Standard Room",
            checkIn: "13 Dec 2023",
            checkOut: "14 Dec 2023",
            status: "Pending",
            amount: "$120",
        },
        {
            id: "BK-003",
            customer: {
                name: "Michael Brown",
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
                email: "michael@example.com",
            },
            roomType: "Family Suite",
            checkIn: "14 Dec 2023",
            checkOut: "18 Dec 2023",
            status: "Checked In",
            amount: "$800",
        },
        {
            id: "BK-004",
            customer: {
                name: "Emily Davis",
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
                email: "emily@example.com",
            },
            roomType: "Standard Room",
            checkIn: "15 Dec 2023",
            checkOut: "16 Dec 2023",
            status: "Cancelled",
            amount: "$120",
        },
        {
            id: "BK-005",
            customer: {
                name: "David Wilson",
                image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
                email: "david@example.com",
            },
            roomType: "Deluxe Suite",
            checkIn: "16 Dec 2023",
            checkOut: "20 Dec 2023",
            status: "Confirmed",
            amount: "$600",
        },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "Confirmed":
                return <Badge className="bg-green-500">Confirmed</Badge>;
            case "Pending":
                return <Badge className="bg-yellow-500">Pending</Badge>;
            case "Checked In":
                return <Badge className="bg-blue-500">Checked In</Badge>;
            case "Cancelled":
                return <Badge variant="destructive">Cancelled</Badge>;
            default:
                return <Badge variant="secondary">{status}</Badge>;
        }
    };

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Booking</h2>
                <Button>+ New Booking</Button>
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

            {/* Recent Bookings Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead>Room Type</TableHead>
                                <TableHead>Check In</TableHead>
                                <TableHead>Check Out</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {bookings.map((booking) => (
                                <TableRow key={booking.id}>
                                    <TableCell>
                                        <div className="flex items-center space-x-3">
                                            <Avatar>
                                                <AvatarImage src={booking.customer.image} />
                                                <AvatarFallback>
                                                    {booking.customer.name[0]}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">
                                                    {booking.customer.name}
                                                </div>
                                                <div className="text-xs text-muted-foreground">
                                                    {booking.customer.email}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{booking.roomType}</TableCell>
                                    <TableCell>{booking.checkIn}</TableCell>
                                    <TableCell>{booking.checkOut}</TableCell>
                                    <TableCell>{getStatusBadge(booking.status)}</TableCell>
                                    <TableCell>{booking.amount}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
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

export default BookingDashboard;
