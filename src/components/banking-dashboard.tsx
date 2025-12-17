import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    ArrowUpRight,
    ArrowDownRight,
    CreditCard,
    DollarSign,
    Wallet,
    Send,
    Plus,
} from "lucide-react";

const BankingDashboard = () => {
    const transactions = [
        {
            id: 1,
            name: "Netflix Subscription",
            date: "Today, 12:30 PM",
            amount: "-$12.99",
            type: "expense",
            avatar: "N",
            color: "bg-red-100 text-red-600",
        },
        {
            id: 2,
            name: "Salary Deposit",
            date: "Yesterday, 09:00 AM",
            amount: "+$4,500.00",
            type: "income",
            avatar: "S",
            color: "bg-green-100 text-green-600",
        },
        {
            id: 3,
            name: "Grocery Store",
            date: "23 Jun, 04:30 PM",
            amount: "-$124.50",
            type: "expense",
            avatar: "G",
            color: "bg-orange-100 text-orange-600",
        },
        {
            id: 4,
            name: "Electric Bill",
            date: "21 Jun, 10:00 AM",
            amount: "-$85.00",
            type: "expense",
            avatar: "E",
            color: "bg-blue-100 text-blue-600",
        },
    ];

    const quickTransferUsers = [
        { name: "Alice", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice" },
        { name: "Bob", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob" },
        { name: "Charlie", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie" },
        { name: "David", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" },
    ];

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Banking</h2>
                <div className="flex items-center space-x-2">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Add New Card
                    </Button>
                </div>
            </div>

            {/* Balance Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white border-none">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <p className="text-purple-100 text-sm">Total Balance</p>
                                <h3 className="text-3xl font-bold mt-1">$24,562.00</h3>
                            </div>
                            <div className="p-2 bg-white/10 rounded-lg">
                                <Wallet className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                                <div className="flex -space-x-2">
                                    <div className="w-8 h-8 rounded-full bg-red-400 opacity-80"></div>
                                    <div className="w-8 h-8 rounded-full bg-yellow-400 opacity-80"></div>
                                </div>
                                <span className="text-sm font-medium">**** 4532</span>
                            </div>
                            <span className="text-sm text-purple-100">12/25</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Income</CardTitle>
                        <ArrowUpRight className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$9,250.00</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            +4.5% from last month
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Expenses</CardTitle>
                        <ArrowDownRight className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$4,250.00</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            -2.1% from last month
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Recent Transactions */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {transactions.map((transaction) => (
                                <div
                                    key={transaction.id}
                                    className="flex items-center justify-between"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center ${transaction.color}`}
                                        >
                                            {transaction.avatar}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium leading-none">
                                                {transaction.name}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {transaction.date}
                                            </p>
                                        </div>
                                    </div>
                                    <div
                                        className={`font-medium ${transaction.type === "income"
                                                ? "text-green-600"
                                                : "text-red-600"
                                            }`}
                                    >
                                        {transaction.amount}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Transfer */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Quick Transfer</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            <div className="flex space-x-4 overflow-x-auto pb-2">
                                {quickTransferUsers.map((user, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-col items-center space-y-2 min-w-[60px] cursor-pointer"
                                    >
                                        <Avatar className="h-12 w-12 border-2 border-transparent hover:border-primary transition-all">
                                            <AvatarImage src={user.image} />
                                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-xs font-medium">{user.name}</span>
                                    </div>
                                ))}
                                <div className="flex flex-col items-center space-y-2 min-w-[60px] cursor-pointer">
                                    <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-primary transition-all">
                                        <Plus className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <span className="text-xs font-medium">Add</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center space-x-2">
                                    <span className="text-2xl font-bold text-gray-500">$</span>
                                    <Input
                                        type="number"
                                        placeholder="0.00"
                                        className="text-2xl font-bold border-none shadow-none focus-visible:ring-0 px-0"
                                    />
                                </div>
                                <Button className="w-full">
                                    Send Money <Send className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default BankingDashboard;
