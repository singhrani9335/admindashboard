import StatCard from "@/components/dashboard/StatCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import UsersTable from "@/components/dashboard/UsersTable";
import AnalyticsCards from "@/components/dashboard/AnalyticsCards";
import Footer from "@/components/layout/Footer";
import TopProducts from "@/components/dashboard/TopProducts";
import RecentActivity from "@/components/dashboard/RecentActivity";
import QuickStats from "@/components/dashboard/QuickStats";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Users" value="1245" />
        <StatCard title="Orders" value="532" />
        <StatCard title="Revenue" value="$12,450" />
        <StatCard title="Products" value="210" />
      </div>

      {/* Analytics */}
      <AnalyticsCards />

      {/* Chart */}
      <RevenueChart />

      {/* Table */}
      <UsersTable />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopProducts />
        <RecentActivity />
      </div>

      <div className="mt-6">
        <QuickStats />
      </div>

    </div>
  );
}