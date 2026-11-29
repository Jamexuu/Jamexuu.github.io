import { Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-paper text-ink relative overflow-x-clip">
      <div className="relative z-10">
        <Outlet />
      </div>
    </div>
  );
}
