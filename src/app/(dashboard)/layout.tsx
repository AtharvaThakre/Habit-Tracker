import { Sidebar, Topbar, MobileNav } from "@/components/layout/navigation";
import { HabitFormModal, DeleteHabitModal } from "@/components/habits/habit-form";
import { ConfettiProvider } from "@/components/rewards/confetti";
import { ToastContainer } from "@/components/ui/toast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-0">
          {children}
        </main>
      </div>
      <MobileNav />

      {/* Global modals & overlays */}
      <HabitFormModal />
      <DeleteHabitModal />
      <ConfettiProvider />
      <ToastContainer />
    </div>
  );
}
