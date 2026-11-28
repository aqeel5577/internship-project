import DashboardCards from "../components/DashboardCards";
import RecentActivity from "../components/RecentActivity";
import UserProfile from "../components/UserProfile";

function Dashboard() {
  return (
    <div className="dashboard">

      <h1>Dashboard Preview</h1>

      <DashboardCards />

      <div className="dashboard-grid">
        <DashboardCards />
        <RecentActivity />
        <UserProfile />
      </div>

    </div>
  );
}

export default Dashboard;