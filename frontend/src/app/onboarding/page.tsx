"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProject } from "@/contexts/ProjectContext";

// Import step components
import { WelcomeStep } from "@/components/onboarding/WelcomeStep";
import { ProjectStep } from "@/components/onboarding/ProjectStep";
import { CompanyStep } from "@/components/onboarding/CompanyStep";
import { StrategyStep } from "@/components/onboarding/StrategyStep";
import { IntegrationStep } from "@/components/onboarding/IntegrationStep";
import { ValidationStep } from "@/components/onboarding/ValidationStep";
import { CompletionStep } from "@/components/onboarding/CompletionStep";

export default function OnboardingPage() {
    const router = useRouter();
    const { currentProject, createProject, updateProject, projects } = useProject();

    const [step, setStep] = useState(1);
    const [userName, setUserName] = useState("");
    const [projectId, setProjectId] = useState<string | null>(null);

    // Initial Data for steps
    const [projectData, setProjectData] = useState<any>({});

    useEffect(() => {
        // Get user info
        const userStr = localStorage.getItem("user");
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                setUserName(user.name?.split(" ")[0] || "Usuário");
            } catch (e) {
                console.error(e);
            }
        }

        // Check if there is already an active project (resume onboarding)
        if (currentProject) {
            setProjectId(currentProject.id);
            setProjectData({
                ...currentProject,
                integrations: {
                    // Primitive check for now
                    website: !!(currentProject as any).website,
                    instagram: !!(currentProject as any).mainChannel?.includes("instagram"),
                }
            });

            // Resume from last step if saved
            if ((currentProject as any).onboardingStep && (currentProject as any).onboardingStep > 1) {
                setStep((currentProject as any).onboardingStep);
            } else if (step === 1 && currentProject) {
                // If we have a project but step 1, probably user skipped or system didn't save. 
                // Let's assume we can skip project creation if name exists
                setStep(3); // Skip to company info
            }
        }
    }, [currentProject]);

    const handleNext = async (data?: any) => {
        // Update local state
        const newData = { ...projectData, ...data };
        setProjectData(newData);

        // Logic per step
        if (step === 2) {
            // Create Project
            try {
                const newProject = await createProject({
                    name: data.name,
                    businessType: data.businessType,
                    segment: data.segment,
                    onboardingStep: 3
                });
                if (newProject && newProject.id) {
                    setProjectId(newProject.id);
                    setStep(3);
                }
            } catch (error) {
                console.error("Failed to create project", error);
                // Handle error (maybe show toast)
            }
            return;
        }

        if (projectId) {
            // Update existing project for other steps
            try {
                const updatePayload: any = { onboardingStep: step + 1 };

                if (step === 3) {
                    updatePayload.companyName = data.companyName;
                    updatePayload.website = data.website;
                    updatePayload.city = data.city;
                    updatePayload.salesModel = data.salesModel;
                }

                if (step === 4) {
                    updatePayload.goalNext3Months = data.goalNext3Months;
                    updatePayload.mainChannel = data.mainChannel;
                }

                if (step === 5) {
                    // Integrations logic (just marking as done or saving tracking codes if we had them)
                    // For now we just proceed
                }

                if (step === 6) {
                    // Validation done
                    updatePayload.onboardingCompleted = true;
                }

                await updateProject(projectId, updatePayload);
                setStep(step + 1);

            } catch (error) {
                console.error("Failed to update project", error);
            }
        } else {
            // Should not happen if step > 2
            setStep(step + 1);
        }
    };

    const handleFinish = () => {
        router.push("/");
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    // Render Steps
    return (
        <div className="w-full">
            {/* Progress Bar */}
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full mb-8 overflow-hidden">
                <div
                    className="h-full bg-blue-600 transition-all duration-500 ease-in-out"
                    style={{ width: `${(step / 7) * 100}%` }}
                ></div>
            </div>

            {step === 1 && (
                <WelcomeStep onNext={() => setStep(2)} currentUserName={userName} />
            )}

            {step === 2 && (
                <ProjectStep onNext={handleNext} initialData={projectData} />
            )}

            {step === 3 && (
                <CompanyStep onNext={handleNext} onBack={handleBack} initialData={projectData} />
            )}

            {step === 4 && (
                <StrategyStep onNext={handleNext} onBack={handleBack} initialData={projectData} />
            )}

            {step === 5 && (
                <IntegrationStep onNext={handleNext} onBack={handleBack} initialData={projectData} />
            )}

            {step === 6 && (
                <ValidationStep onNext={() => handleNext()} onBack={handleBack} />
            )}

            {step === 7 && (
                <CompletionStep onFinish={handleFinish} />
            )}
        </div>
    );
}
