import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Activity, Clock, MousePointerClick } from "lucide-react";
import AnalyticsCharts from "./dashboard/AnalyticsCharts";

const AnalyticsDashboard = () => {
    const stats = [
        {
            title: "Total Visitors",
            value: "1.2M",
            change: "+12% from last month",
            icon: <Users className="h-4 w-4 text-muted-foreground" />,
        },
        {
            title: "Bounce Rate",
            value: "42.3%",
            change: "-5% from last month",
            icon: <Activity className="h-4 w-4 text-muted-foreground" />,
        },
        {
            title: "Avg. Session Duration",
            value: "4m 32s",
            change: "+10% from last month",
            icon: <Clock className="h-4 w-4 text-muted-foreground" />,
        },
        {
            title: "Click Rate",
            value: "24.5%",
            change: "+2% from last month",
            icon: <MousePointerClick className="h-4 w-4 text-muted-foreground" />,
        },
    ];

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
                <div className="flex items-center space-x-2">
                    <Button variant="outline">Last 30 Days</Button>
                    <Button>Export Data</Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            {stat.icon}
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">{stat.change}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <AnalyticsCharts />
        </div>
    );
};

export default AnalyticsDashboard;
