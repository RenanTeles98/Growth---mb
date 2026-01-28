"use client";

import { Sidebar } from "@/components/ui/Sidebar";
import NotificationBell from "@/components/NotificationBell";
import ProfileMenu from "@/components/ProfileMenu";
import { useEffect, useState } from "react";

import OnboardingModal from "@/components/onboarding/OnboardingModal";

function DashboardContent({ children }: { children: React.ReactNode }) {
    const [userName, setUserName] = useState<string>("");

    useEffect(() => {
        // Get user info from localStorage or API
        const user = localStorage.getItem("user");
        if (user) {
            const userData = JSON.parse(user);
            setUserName(userData.name || "Usuário");
        }
    }, []);

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <OnboardingModal /> {/* Modal overlaid on top */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-14 lg:h-[60px] border-b bg-white dark:bg-slate-950 flex items-center justify-between px-6">
                    <h1 className="text-lg font-semibold text-slate-900 dark:text-white">
                        Plataforma de Growth Marketing
                    </h1>
                    <div className="flex items-center gap-4">
                        <NotificationBell />
                        <ProfileMenu />
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardContent>{children}</DashboardContent>
    );
}
