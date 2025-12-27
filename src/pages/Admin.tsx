import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  Users, 
  LayoutDashboard,
  CalendarDays,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  TrendingUp,
  Check,
  XCircle,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// Initial mock data
const initialBookings = [
  { id: 1, court: "Court A", time: "06:00 - 07:00", customer: "Ram Shrestha", phone: "9841000001", status: "confirmed", amount: 1500 },
  { id: 2, court: "Court B", time: "07:00 - 08:00", customer: "Sita Gurung", phone: "9841000002", status: "confirmed", amount: 1200 },
  { id: 3, court: "Court A", time: "08:00 - 09:00", customer: "Hari Tamang", phone: "9841000003", status: "pending", amount: 1500 },
  { id: 4, court: "Court C", time: "09:00 - 10:00", customer: "Gita Magar", phone: "9841000004", status: "confirmed", amount: 1800 },
  { id: 5, court: "Court B", time: "17:00 - 18:00", customer: "Krishna Rai", phone: "9841000005", status: "pending", amount: 1500 },
  { id: 6, court: "Court A", time: "18:00 - 19:00", customer: "Mina Thapa", phone: "9841000006", status: "confirmed", amount: 1800 },
];

const stats = [
  { label: "Today's Bookings", value: "12", icon: Calendar, change: "+3 from yesterday" },
  { label: "Revenue Today", value: "रू 18,500", icon: DollarSign, change: "+12% this week" },
  { label: "Total Customers", value: "234", icon: Users, change: "+8 new this week" },
  { label: "Occupancy Rate", value: "78%", icon: TrendingUp, change: "+5% this month" },
];

const sidebarItemsConfig = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: CalendarDays, label: "Bookings", id: "bookings" },
  { icon: CreditCard, label: "Payments", id: "payments" },
  { icon: Users, label: "Customers", id: "customers" },
  { icon: Settings, label: "Settings", id: "settings" },
];

const Admin = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [bookings, setBookings] = useState(initialBookings);
  const { toast } = useToast();

  const handleConfirmBooking = (id: number, customerName: string) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === id ? { ...booking, status: "confirmed" } : booking
      )
    );
    toast({
      title: "Booking Confirmed!",
      description: `${customerName}'s booking has been confirmed successfully.`,
    });
  };

  const handleCancelBooking = (id: number, customerName: string) => {
    setBookings(prev => prev.filter(booking => booking.id !== id));
    toast({
      title: "Booking Cancelled",
      description: `${customerName}'s booking has been cancelled.`,
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform lg:translate-x-0 lg:static",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">F</span>
            </div>
            <span className="font-display font-bold text-xl">FutsalHub</span>
          </Link>
        </div>

        <nav className="p-4 space-y-1">
          {sidebarItemsConfig.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                activeTab === item.id 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <Link to="/">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground">
              <LogOut className="w-5 h-5" />
              Back to Website
            </Button>
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-foreground/50 z-40 lg:hidden" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}

      {/* Main Content */}
      <main className="flex-1 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
          <div className="px-4 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                className="lg:hidden p-2 hover:bg-secondary rounded-lg"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div>
                <h1 className="text-xl font-display font-bold">Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, Admin</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:block">
                <Input placeholder="Search bookings..." className="w-64" />
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center">
                <span className="text-primary-foreground font-semibold">A</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 lg:p-8">
          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div 
                key={stat.label} 
                className="p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-glow transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="text-2xl font-display font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
                <div className="text-xs text-primary mt-2">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* Today's Bookings */}
          <div className="rounded-2xl bg-card border border-border shadow-card overflow-hidden">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <h2 className="text-xl font-display font-bold">Today's Bookings</h2>
                <p className="text-sm text-muted-foreground">Manage and confirm bookings</p>
              </div>
              <Button variant="hero" size="sm">
                Add Booking
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-secondary/50">
                    <th className="text-left px-6 py-3 text-sm font-semibold text-muted-foreground">Court</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-muted-foreground">Time</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-muted-foreground">Customer</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-muted-foreground">Phone</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-muted-foreground">Amount</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-muted-foreground">Status</th>
                    <th className="text-left px-6 py-3 text-sm font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-semibold">{booking.court}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          {booking.time}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium">{booking.customer}</td>
                      <td className="px-6 py-4 text-muted-foreground">{booking.phone}</td>
                      <td className="px-6 py-4">
                        <span className="font-display font-semibold text-primary">
                          रू {booking.amount.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold",
                          booking.status === "confirmed" 
                            ? "bg-primary/10 text-primary" 
                            : "bg-accent/10 text-accent"
                        )}>
                          {booking.status === "confirmed" ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {booking.status === "pending" && (
                            <Button 
                              size="sm" 
                              variant="default" 
                              className="h-8"
                              onClick={() => handleConfirmBooking(booking.id, booking.customer)}
                            >
                              Confirm
                            </Button>
                          )}
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-8 text-destructive hover:text-destructive"
                            onClick={() => handleCancelBooking(booking.id, booking.customer)}
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-border flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Showing {bookings.length} bookings</p>
              <Button variant="ghost" size="sm" className="gap-1" onClick={() => setActiveTab("bookings")}>
                View All <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Revenue Overview */}
          <div className="mt-8 grid lg:grid-cols-2 gap-6">
            {/* Weekly Revenue */}
            <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
              <h3 className="text-lg font-display font-bold mb-4">Weekly Revenue</h3>
              <div className="space-y-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => {
                  const values = [12000, 15000, 18000, 14000, 20000, 25000, 22000];
                  const max = Math.max(...values);
                  return (
                    <div key={day} className="flex items-center gap-4">
                      <span className="w-8 text-sm text-muted-foreground">{day}</span>
                      <div className="flex-1 h-4 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-hero rounded-full transition-all duration-500"
                          style={{ width: `${(values[i] / max) * 100}%` }}
                        />
                      </div>
                      <span className="w-20 text-sm font-medium text-right">
                        रू {values[i].toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 pt-4 border-t border-border flex justify-between">
                <span className="text-muted-foreground">Total This Week</span>
                <span className="text-xl font-display font-bold text-gradient">रू 1,26,000</span>
              </div>
            </div>

            {/* Court Utilization */}
            <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
              <h3 className="text-lg font-display font-bold mb-4">Court Utilization Today</h3>
              <div className="space-y-6">
                {[
                  { name: 'Court A - Premium', utilization: 85, bookings: 10 },
                  { name: 'Court B - Standard', utilization: 70, bookings: 8 },
                  { name: 'Court C - Indoor', utilization: 60, bookings: 7 },
                ].map((court) => (
                  <div key={court.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{court.name}</span>
                      <span className="text-sm text-muted-foreground">{court.bookings} bookings</span>
                    </div>
                    <div className="h-3 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          court.utilization >= 80 ? "bg-gradient-hero" : 
                          court.utilization >= 60 ? "bg-primary" : "bg-accent"
                        )}
                        style={{ width: `${court.utilization}%` }}
                      />
                    </div>
                    <div className="text-right text-sm text-muted-foreground mt-1">
                      {court.utilization}% utilized
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
