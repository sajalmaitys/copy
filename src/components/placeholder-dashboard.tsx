import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Construction } from "lucide-react";

interface PlaceholderDashboardProps {
    title: string;
}

const PlaceholderDashboard = ({ title }: PlaceholderDashboardProps) => {
    return (
        <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
            <Card className="w-full max-w-md text-center">
                <CardContent className="p-10 flex flex-col items-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                        <Construction className="h-10 w-10 text-gray-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
                    <p className="text-gray-500">
                        This section is currently under construction. Please check back later.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
};

export default PlaceholderDashboard;
