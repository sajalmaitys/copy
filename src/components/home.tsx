import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import DashboardContent from "./dashboard/DashboardContent";
import EcommerceDashboard from "./ecommerce-dashboard";
import AnalyticsDashboard from "./analytics-dashboard";
import BankingDashboard from "./banking-dashboard";
import BookingDashboard from "./booking-dashboard";
import UserDashboard from "./user-dashboard";
import FileDashboard from "./file-dashboard";
import InvoicesDashboard from "./invoices-dashboard";
import BlogDashboard from "./blog-dashboard";
import MailDashboard from "./mail-dashboard";
import ChatDashboard from "./chat-dashboard";
import CalendarDashboard from "./calendar-dashboard";
import PlaceholderDashboard from "./placeholder-dashboard";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import {
  Search,
  Bell,
  Settings,
  ChevronDown,
  MoreVertical,
  Facebook,
  Twitter,
  Linkedin,
  Globe,
} from "lucide-react";

const Home = () => {
  const [activeTab, setActiveTab] = useState("app");

  const renderContent = () => {
    switch (activeTab) {
      case "app":
        return <DashboardContent />;
      case "ecommerce":
        return <EcommerceDashboard />;
      case "analytics":
        return <AnalyticsDashboard />;
      case "banking":
        return <BankingDashboard />;
      case "booking":
        return <BookingDashboard />;
      case "file":
        return <FileDashboard />;
      case "user":
        return <UserDashboard />;
      case "ecommerce-management":
        return <PlaceholderDashboard title="E-Commerce Management" />;
      case "invoices":
        return <InvoicesDashboard />;
      case "blog":
        return <BlogDashboard />;
      case "file-manager":
        return <PlaceholderDashboard title="File Manager" />;
      case "mail":
        return <MailDashboard />;
      case "chat":
        return <ChatDashboard />;
      case "calendar":
        return <CalendarDashboard />;
      case "korean":
        return <PlaceholderDashboard title="Korean App" />;
      default:
        return <DashboardContent />;
    }
  };

  const SidebarItem = ({
    id,
    icon,
    label,
    badge,
  }: {
    id: string;
    icon: string;
    label: string;
    badge?: string;
  }) => (
    <div
      className={`flex items-center justify-between px-2 py-2 text-sm font-medium rounded-md cursor-pointer ${activeTab === id ? "bg-gray-100 text-gray-900" : "text-gray-600 hover:bg-gray-50"}`}
      onClick={() => setActiveTab(id)}
    >
      <div className="flex items-center">
        <span className="mr-3 text-gray-500">{icon}</span>
        {label}
      </div>
      {badge && (
        <Badge variant="destructive" className="text-xs">
          {badge}
        </Badge>
      )}
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex items-center">
          <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center text-white font-bold mr-2">
            S
          </div>
          <span className="font-semibold text-gray-700">SAJAL MAITY</span>
        </div>

        <div className="p-4 border-b border-gray-200">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            GENERAL
          </h3>
          <div className="cursor-pointer mt-4 space-y-2">
            <SidebarItem id="app" icon="📱" label="App" />
            <SidebarItem id="ecommerce" icon="🛒" label="E-commerce" />
            <SidebarItem id="analytics" icon="📊" label="Analytics" />
            <SidebarItem id="banking" icon="📈" label="Banking" />
            <SidebarItem id="booking" icon="🏨" label="Booking" />
            <SidebarItem id="file" icon="📄" label="File" />
          </div>
        </div>

        <div className="p-4 border-b border-gray-200">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            MANAGEMENT
          </h3>
          <div className=" cursor-pointer mt-4 space-y-2">
            <SidebarItem id="user" icon="👤" label="User" />
            <SidebarItem
              id="ecommerce-management"
              icon="🛒"
              label="E-Commerce"
            />
            <SidebarItem id="invoices" icon="📝" label="Invoices" />
            <SidebarItem id="blog" icon="📰" label="Blog" />
            <SidebarItem id="file-manager" icon="📁" label="File manager" />
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            APPS
          </h3>
          <div className=" cursor-pointer mt-4 space-y-2">
            <SidebarItem id="mail" icon="✉️" label="Mail" badge="25+" />
            <SidebarItem id="chat" icon="💬" label="Chat" />
            <SidebarItem id="calendar" icon="📅" label="Calendar" />
            <SidebarItem id="korean" icon="🇰🇷" label="Korean" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white p-4 flex items-center justify-between border-b border-gray-200">
          <div className="flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Bell className="h-5 w-5 text-gray-500" />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Settings className="h-5 w-5 text-gray-500" />
            </button>
            <div className="flex items-center">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=pritam"
                  alt="User"
                />
                <AvatarFallback>PS</AvatarFallback>
              </Avatar>
              <ChevronDown className="h-4 w-4 text-gray-500 ml-2" />
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        {renderContent()}
      </div>
    </div>
  );
};

export default Home;
