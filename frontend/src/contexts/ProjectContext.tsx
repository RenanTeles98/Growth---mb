"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchAPI } from '@/lib/api';

interface Project {
    id: string;
    name: string;
    description?: string;
    domain?: string;
    logo?: string;
    isActive: boolean;
    // Onboarding fields
    businessType?: string;
    segment?: string;
    companyName?: string;
    website?: string;
    city?: string;
    region?: string;
    salesModel?: string;
    averageTicket?: number;
    mainObjective?: string;
    goalNext3Months?: string;
    mainChannel?: string;
    // Funnel Mapping
    acquisitionChannels?: string[];
    engagementChannels?: string[];
    conversionChannels?: string[];
    onboardingCompleted?: boolean;
    onboardingStep?: number;
}

interface ProjectContextType {
    currentProject: Project | null;
    projects: Project[];
    loading: boolean;
    switchProject: (projectId: string) => Promise<void>;
    createProject: (data: Partial<Project>) => Promise<Project>;
    updateProject: (projectId: string, data: Partial<Project>) => Promise<void>;
    refreshProjects: () => Promise<void>;
    isOnboardingOpen: boolean;
    setIsOnboardingOpen: (isOpen: boolean) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
    const [currentProject, setCurrentProject] = useState<Project | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

    const loadProjects = async () => {
        try {
            setLoading(true);
            const data = await fetchAPI('/projects');
            setProjects(data);

            // Set active project
            const active = data.find((p: Project) => p.isActive);
            if (active) {
                setCurrentProject(active);
            } else if (data.length > 0) {
                // If no active project, set first one as active
                await switchProject(data[0].id);
            }
        } catch (error) {
            console.error('Error loading projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const switchProject = async (projectId: string) => {
        try {
            await fetchAPI(`/projects/${projectId}/activate`, { method: 'PUT' });
            await loadProjects();
        } catch (error) {
            console.error('Error switching project:', error);
        }
    };

    const createProject = async (data: Partial<Project>) => {
        try {
            const newProject = await fetchAPI('/projects', {
                method: 'POST',
                body: JSON.stringify(data),
            });
            await loadProjects();
            return newProject;
        } catch (error) {
            console.error('Error creating project:', error);
            throw error;
        }
    };

    const updateProject = async (projectId: string, data: Partial<Project>) => {
        try {
            await fetchAPI(`/projects/${projectId}`, {
                method: 'PUT',
                body: JSON.stringify(data),
            });
            await loadProjects();
        } catch (error) {
            console.error('Error updating project:', error);
            throw error;
        }
    };

    useEffect(() => {
        // Only load if configured
        if (typeof window !== 'undefined') {
            loadProjects();
        }
    }, []);

    return (
        <ProjectContext.Provider
            value={{
                currentProject,
                projects,
                loading,
                switchProject,
                createProject,
                updateProject,
                refreshProjects: loadProjects,
                isOnboardingOpen,
                setIsOnboardingOpen
            }}
        >
            {children}
        </ProjectContext.Provider>
    );
}

export function useProject() {
    const context = useContext(ProjectContext);
    if (context === undefined) {
        throw new Error('useProject must be used within a ProjectProvider');
    }
    return context;
}
