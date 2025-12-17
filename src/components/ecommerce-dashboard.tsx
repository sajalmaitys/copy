import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    ShoppingBag,
    DollarSign,
    Users,
    Package,
    MoreHorizontal,
    ArrowUpRight,
    ArrowDownRight,
} from "lucide-react";

const EcommerceDashboard = () => {
    const stats = [
        {
            title: "Total Revenue",
            value: "$45,231.89",
            change: "+20.1% from last month",
            icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
            trend: "up",
        },
        {
            title: "Subscriptions",
            value: "+2350",
            change: "+180.1% from last month",
            icon: <Users className="h-4 w-4 text-muted-foreground" />,
            trend: "up",
        },
        {
            title: "Sales",
            value: "+12,234",
            change: "+19% from last month",
            icon: <ShoppingBag className="h-4 w-4 text-muted-foreground" />,
            trend: "up",
        },
        {
            title: "Active Now",
            value: "+573",
            change: "+201 since last hour",
            icon: <Package className="h-4 w-4 text-muted-foreground" />,
            trend: "up",
        },
    ];

    const recentOrders = [
        {
            id: "ORD-001",
            customer: "Liam Johnson",
            email: "liam@example.com",
            amount: "$250.00",
            status: "Paid",
            date: "2023-06-23",
        },
        {
            id: "ORD-002",
            customer: "Olivia Smith",
            email: "olivia@example.com",
            amount: "$150.00",
            status: "Pending",
            date: "2023-06-24",
        },
        {
            id: "ORD-003",
            customer: "Noah Williams",
            email: "noah@example.com",
            amount: "$350.00",
            status: "Paid",
            date: "2023-06-25",
        },
        {
            id: "ORD-004",
            customer: "Emma Brown",
            email: "emma@example.com",
            amount: "$450.00",
            status: "Failed",
            date: "2023-06-26",
        },
        {
            id: "ORD-005",
            customer: "Ava Jones",
            email: "ava@example.com",
            amount: "$550.00",
            status: "Paid",
            date: "2023-06-27",
        },
    ];

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">E-commerce</h2>
                <div className="flex items-center space-x-2">
                    <Button>Download Report</Button>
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
                            <p className="text-xs text-muted-foreground flex items-center mt-1">
                                {stat.trend === "up" ? (
                                    <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                                ) : (
                                    <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                                )}
                                <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>
                                    {stat.change}
                                </span>
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[100px]">Order</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentOrders.map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell className="font-medium">{order.id}</TableCell>
                                        <TableCell>
                                            <div className="font-medium">{order.customer}</div>
                                            <div className="text-sm text-muted-foreground">
                                                {order.email}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    order.status === "Paid"
                                                        ? "default"
                                                        : order.status === "Pending"
                                                            ? "secondary"
                                                            : "destructive"
                                                }
                                            >
                                                {order.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">{order.amount}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Top Products</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center">
                                    <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                                        <Package className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            Product Name {i}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Category {i}
                                        </p>
                                    </div>
                                    <div className="ml-auto font-medium">+$1,999.00</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default EcommerceDashboard;
