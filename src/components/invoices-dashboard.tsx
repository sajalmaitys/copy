import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
    Plus,
    Search,
    MoreHorizontal,
    FileText,
    CheckCircle,
    Clock,
    AlertCircle,
    Download,
    Eye,
    Trash2,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const InvoicesDashboard = () => {
    const stats = [
        {
            title: "Total Invoices",
            value: "154",
            amount: "$24,500",
            icon: <FileText className="h-4 w-4 text-blue-600" />,
            bg: "bg-blue-100",
        },
        {
            title: "Paid",
            value: "120",
            amount: "$18,200",
            icon: <CheckCircle className="h-4 w-4 text-green-600" />,
            bg: "bg-green-100",
        },
        {
            title: "Pending",
            value: "25",
            amount: "$4,800",
            icon: <Clock className="h-4 w-4 text-yellow-600" />,
            bg: "bg-yellow-100",
        },
        {
            title: "Overdue",
            value: "9",
            amount: "$1,500",
            icon: <AlertCircle className="h-4 w-4 text-red-600" />,
            bg: "bg-red-100",
        },
    ];

    const invoices = [
        {
            id: "INV-001",
            client: "Acme Corp",
            date: "10 Dec 2023",
            dueDate: "20 Dec 2023",
            amount: "$1,200.00",
            status: "Paid",
        },
        {
            id: "INV-002",
            client: "Globex Inc",
            date: "12 Dec 2023",
            dueDate: "22 Dec 2023",
            amount: "$850.00",
            status: "Pending",
        },
        {
            id: "INV-003",
            client: "Soylent Corp",
            date: "05 Dec 2023",
            dueDate: "15 Dec 2023",
            amount: "$2,300.00",
            status: "Overdue",
        },
        {
            id: "INV-004",
            client: "Initech",
            date: "14 Dec 2023",
            dueDate: "24 Dec 2023",
            amount: "$500.00",
            status: "Paid",
        },
        {
            id: "INV-005",
            client: "Umbrella Corp",
            date: "15 Dec 2023",
            dueDate: "25 Dec 2023",
            amount: "$3,500.00",
            status: "Pending",
        },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "Paid":
                return <Badge className="bg-green-500">Paid</Badge>;
            case "Pending":
                return <Badge className="bg-yellow-500">Pending</Badge>;
            case "Overdue":
                return <Badge variant="destructive">Overdue</Badge>;
            default:
                return <Badge variant="secondary">{status}</Badge>;
        }
    };

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Invoices</h2>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Create Invoice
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
                                <p className="text-xs text-muted-foreground">{stat.amount}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Invoices Table */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <CardTitle>Recent Invoices</CardTitle>
                    <div className="relative w-64">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search invoices..." className="pl-8" />
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice ID</TableHead>
                                <TableHead>Client</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoices.map((invoice) => (
                                <TableRow key={invoice.id}>
                                    <TableCell className="font-medium">{invoice.id}</TableCell>
                                    <TableCell>{invoice.client}</TableCell>
                                    <TableCell>{invoice.date}</TableCell>
                                    <TableCell>{invoice.dueDate}</TableCell>
                                    <TableCell>{invoice.amount}</TableCell>
                                    <TableCell>{getStatusBadge(invoice.status)}</TableCell>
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
                                                    <Eye className="mr-2 h-4 w-4" /> View
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Download className="mr-2 h-4 w-4" /> Download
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

export default InvoicesDashboard;
