"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProject } from "@/contexts/ProjectContext";
import { Dialog, DialogContent } from "@/components/ui/Dialog"; // Assuming you have a Dialog component or I'll use a custom overlay

// Import step components
import { WelcomeStep } from "@/components/onboarding/WelcomeStep";
import { ProjectStep } from "@/components/onboarding/ProjectStep";
import { CompanyStep } from "@/components/onboarding/CompanyStep";
import { FunnelStep } from "@/components/onboarding/FunnelStep";
import { StrategyStep } from "@/components/onboarding/StrategyStep";
import { IntegrationStep } from "@/components/onboarding/IntegrationStep";
import { ValidationStep } from "@/components/onboarding/ValidationStep";
import { CompletionStep } from "@/components/onboarding/CompletionStep";
import { X } from "lucide-react";

export default function OnboardingModal() {
    const { currentProject, projects, createProject, updateProject, loading, isOnboardingOpen, setIsOnboardingOpen } = useProject();

    const [step, setStep] = useState(1);
    const [userName, setUserName] = useState("");
    const [projectId, setProjectId] = useState<string | null>(null);
    // const [isOpen, setIsOpen] = useState(false);  <-- REPLACED BY CONTEXT
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [projectData, setProjectData] = useState<any>({});
    const [error, setError] = useState("");

    // Detect if we need to show onboarding
    useEffect(() => {
        if (!loading) {
            const hasNoProjects = projects.length === 0;
            const hasIncompleteProject = currentProject && !(currentProject as any).onboardingCompleted;

            // Auto-open disabled per user request to have manual control.
            // if (hasNoProjects) {
            //    setIsOnboardingOpen(true);
            //    setIsOnboardingOpen(true);
            // } 
        }

        // Sync state with current project if exists
        if (currentProject) {
            setProjectId(currentProject.id);
            setProjectData({
                ...currentProject,
                acquisitionChannels: (currentProject as any).acquisitionChannels || [],
                engagementChannels: (currentProject as any).engagementChannels || [],
                conversionChannels: (currentProject as any).conversionChannels || [],
                integrations: {
                    website: !!(currentProject as any).website,
                    instagram: !!(currentProject as any).mainChannel?.includes("instagram"),
                }
            });

            // Resume logic
            if ((currentProject as any).onboardingStep && (currentProject as any).onboardingStep > 1) {
                setStep((currentProject as any).onboardingStep);
            } else if (step === 1) {
                // If project exists but step is 1, assume we passed creation
                setStep(3);
            }
        }

        // Get user name
        const userStr = localStorage.getItem("user");
        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                setUserName(user.name?.split(" ")[0] || "Usuário");
            } catch (e) { }
        }
    }, [loading, projects.length, currentProject]);


    const validatePayload = (data: any) => {
        const errors: string[] = [];

        if (!data.name || data.name.length < 3) {
            errors.push("Nome do projeto deve ter no mínimo 3 caracteres");
        }

        if (step === 6) {
            // Validações finais antes de criar projeto
            if (!data.acquisitionChannels || data.acquisitionChannels.length === 0) {
                errors.push("Selecione ao menos 1 canal de aquisição");
            }
            if (!data.engagementChannels || data.engagementChannels.length === 0) {
                errors.push("Selecione ao menos 1 canal de engajamento");
            }
            if (!data.conversionChannels || data.conversionChannels.length === 0) {
                errors.push("Selecione ao menos 1 canal de conversão");
            }
        }

        if (errors.length > 0) {
            throw new Error(errors.join(". "));
        }
    };

    const handleNext = async (data?: any) => {
        setError("");
        setIsSubmitting(true);

        // Update local state
        const newData = { ...projectData, ...data };
        setProjectData(newData);

        try {
            // Validate payload
            validatePayload(newData);

            // ONLY create project at step 6 (validation step) with ALL data
            if (step === 6) {
                console.log("[ONBOARDING] Creating project with all data:", newData);

                const createdProject = await createProject({
                    name: newData.name || "Novo Projeto",
                    businessType: newData.businessType,
                    segment: newData.segment,
                    companyName: newData.companyName,
                    website: newData.website,
                    city: newData.city,
                    salesModel: newData.salesModel,
                    acquisitionChannels: newData.acquisitionChannels || [],
                    engagementChannels: newData.engagementChannels || [],
                    conversionChannels: newData.conversionChannels || [],
                    goalNext3Months: newData.goalNext3Months,
                    mainChannel: newData.mainChannel,
                    // Include integrations data
                    websiteConnected: newData.integrations?.website || false,
                    instagramConnected: newData.integrations?.instagram || false,
                    onboardingCompleted: true,
                    onboardingStep: 7
                });

                if (createdProject && createdProject.id) {
                    console.log("[ONBOARDING] ✅ Project created successfully:", createdProject.id);
                    setProjectId(createdProject.id);
                    setStep(7);
                } else {
                    throw new Error("Falha ao criar projeto - resposta inválida do servidor");
                }
            } else {
                // For all other steps, just move forward
                setStep(step + 1);
            }
        } catch (err: any) {
            console.error("[ONBOARDING] Error:", err);

            // Parse error message
            let errorMessage = "Ocorreu um erro inesperado. Tente novamente.";

            if (err.response?.data?.message) {
                errorMessage = err.response.data.message;
            } else if (err.message) {
                errorMessage = err.message;
            }

            setError(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };


    const handleFinish = () => {
        setIsOnboardingOpen(false);
        // Page reload to ensure fresh state
        window.location.href = "/";
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
        setError("");
    };

    if (!isOnboardingOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-200 dark:border-slate-800">

                {/* Header / Progress */}
                <div className="bg-slate-50 dark:bg-slate-950 px-8 py-6 border-b dark:border-slate-800 relative">
                    <button
                        onClick={() => setIsOnboardingOpen(false)}
                        className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="flex justify-between items-center mb-4">
                        <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                            Passo {step} de 7
                        </span>
                        <div className="h-2 flex-1 mx-4 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-600 transition-all duration-500 ease-in-out"
                                style={{ width: `${(step / 7) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm mb-2">
                            {error}
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-8 max-h-[80vh] overflow-y-auto">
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
                        <FunnelStep onNext={handleNext} onBack={handleBack} initialData={projectData} />
                    )}

                    {step === 5 && (
                        <StrategyStep onNext={handleNext} onBack={handleBack} initialData={projectData} />
                    )}

                    {/* TEMPORARILY DISABLED FOR TESTING
                    {step === 6 && (
                        <IntegrationStep onNext={handleNext} onBack={handleBack} initialData={projectData} />
                    )}
                    */}

                    {step === 6 && (
                        <ValidationStep onNext={() => handleNext()} onBack={handleBack} />
                    )}

                    {step === 7 && (
                        <CompletionStep onFinish={handleFinish} />
                    )}
                </div>
            </div>
        </div>
    );
}
