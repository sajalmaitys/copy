import React, { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Plus, Clock, MapPin, Calendar as CalendarIcon, MoreVertical } from "lucide-react";

const CalendarDashboard = () => {
    const [date, setDate] = useState<Date | undefined>(new Date());

    const events = [
        {
            id: 1,
            title: "Team Sync",
            time: "10:00 AM - 11:00 AM",
            date: new Date(),
            location: "Conference Room A",
            type: "work",
            attendees: ["Alice", "Bob", "Charlie"],
        },
        {
            id: 2,
            title: "Lunch with Client",
            time: "12:30 PM - 1:30 PM",
            date: new Date(),
            location: "Bistro Cafe",
            type: "personal",
            attendees: ["David"],
        },
        {
            id: 3,
            title: "Project Review",
            time: "3:00 PM - 4:30 PM",
            date: new Date(),
            location: "Online",
            type: "work",
            attendees: ["Eva", "Frank", "Grace", "Hannah"],
        },
        {
            id: 4,
            title: "Design Workshop",
            time: "10:00 AM - 12:00 PM",
            date: new Date(new Date().setDate(new Date().getDate() + 1)),
            location: "Studio",
            type: "work",
            attendees: ["Alice", "Bob"],
        },
    ];

    const selectedDateEvents = events.filter(
        (event) =>
            date &&
            event.date.getDate() === date.getDate() &&
            event.date.getMonth() === date.getMonth() &&
            event.date.getFullYear() === date.getFullYear()
    );

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen flex flex-col md:flex-row gap-6">
            {/* Calendar View */}
            <Card className="flex-1">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle>Calendar</CardTitle>
                    <div className="flex space-x-2">
                        <Button variant="outline" size="sm">Day</Button>
                        <Button variant="outline" size="sm">Week</Button>
                        <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">Month</Button>
                    </div>
                </CardHeader>
                <CardContent className="flex justify-center p-6">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border shadow p-4 w-full max-w-[400px]"
                    />
                </CardContent>
            </Card>

            {/* Events Sidebar */}
            <Card className="w-full md:w-96 flex flex-col h-full md:h-auto">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-lg">
                        {date ? date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : "Events"}
                    </CardTitle>
                    <Button size="icon" variant="ghost">
                        <Plus className="h-5 w-5 text-blue-600" />
                    </Button>
                </CardHeader>
                <Separator />
                <CardContent className="flex-1 p-0">
                    <ScrollArea className="h-[500px] p-4">
                        {selectedDateEvents.length > 0 ? (
                            <div className="space-y-4">
                                {selectedDateEvents.map((event) => (
                                    <div
                                        key={event.id}
                                        className={`p-4 rounded-lg border-l-4 shadow-sm bg-white ${event.type === "work" ? "border-blue-500" : "border-green-500"
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-semibold text-gray-900">{event.title}</h4>
                                            <Button variant="ghost" size="icon" className="h-6 w-6">
                                                <MoreVertical className="h-4 w-4 text-gray-400" />
                                            </Button>
                                        </div>
                                        <div className="flex items-center text-xs text-gray-500 mb-1">
                                            <Clock className="h-3 w-3 mr-1" />
                                            {event.time}
                                        </div>
                                        <div className="flex items-center text-xs text-gray-500 mb-3">
                                            <MapPin className="h-3 w-3 mr-1" />
                                            {event.location}
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex -space-x-2">
                                                {event.attendees.map((attendee, i) => (
                                                    <Avatar key={i} className="h-6 w-6 border-2 border-white">
                                                        <AvatarFallback className="text-[10px] bg-gray-200">
                                                            {attendee[0]}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                ))}
                                            </div>
                                            <Badge
                                                variant="secondary"
                                                className={
                                                    event.type === "work"
                                                        ? "bg-blue-100 text-blue-700"
                                                        : "bg-green-100 text-green-700"
                                                }
                                            >
                                                {event.type}
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center p-8 text-gray-500">
                                <CalendarIcon className="h-12 w-12 mb-3 text-gray-300" />
                                <p>No events scheduled for this day.</p>
                                <Button variant="link" className="text-blue-600 mt-2">
                                    Create an event
                                </Button>
                            </div>
                        )}
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    );
};

export default CalendarDashboard;
