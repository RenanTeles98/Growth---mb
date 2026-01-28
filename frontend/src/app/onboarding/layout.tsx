"use client";

import { useProject } from "@/contexts/ProjectContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function OnboardingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { currentProject, loading } = useProject();
    const router = useRouter();

    // Protect onboarding route
    // If onboarding is completed, redirect to dashboard
    useEffect(() => {
        if (!loading && currentProject && (currentProject as any).onboardingCompleted) {
            router.push("/");
        }
    }, [currentProject, loading, router]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-4xl">
                {children}
            </div>

            <div className="mt-8 text-center text-sm text-slate-500">
                <p>&copy; {new Date().getFullYear()} Growfy. Todos os direitos reservados.</p>
            </div>
        </div>
    );
}
