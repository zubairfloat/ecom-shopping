
import { Navbar } from "@/components/layout/Navbar";
import { AnalyticsDashboard } from "@/components/dashboard/AnalyticsDashboard";
import { 
  Terminal, 
  Search, 
  Bell, 
  User,
  LayoutGrid,
  Shield,
  Layers
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12 px-6 container mx-auto">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20">
              <Terminal className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-headline text-white">Nexus Intelligence</h1>
              <p className="text-muted-foreground text-sm">Real-time system health and commerce metrics</p>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="glass-morphism border-white/10 pl-10 h-10 text-white" placeholder="Search metrics..." />
            </div>
            <div className="flex gap-2">
              <div className="w-10 h-10 rounded-xl glass-morphism flex items-center justify-center border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
                <Bell className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="w-10 h-10 rounded-xl glass-morphism flex items-center justify-center border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Nav (Mock) */}
          <aside className="lg:w-64 space-y-2 hidden lg:block">
            {[
              { label: "Overview", icon: LayoutGrid, active: true },
              { label: "Security", icon: Shield },
              { label: "Architecture", icon: Layers },
            ].map((item, i) => (
              <div 
                key={i} 
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${item.active ? 'bg-primary/10 text-primary border border-primary/20' : 'text-muted-foreground hover:text-white hover:bg-white/5'}`}
              >
                <item.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </aside>

          <main className="flex-1">
            <AnalyticsDashboard />
          </main>
        </div>
      </div>
    </div>
  );
}
