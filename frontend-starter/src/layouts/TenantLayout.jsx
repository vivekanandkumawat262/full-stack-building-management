// src/pages/user/UserLayout.jsx
import { Outlet } from "react-router-dom";
import TechnicianSidebar from "../components/technician/TechnicianSidebar";
import TenantSidebar from "../components/tenant/TenantSidebar"

export default function UserLayout() {
  return (
    <div className="flex bg-gray-50 min-w-screen min-h-screen">
      <TenantSidebar />
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
