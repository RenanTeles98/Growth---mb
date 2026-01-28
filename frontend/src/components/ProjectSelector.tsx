"use client";

import { useState } from "react";
import { useProject } from "@/contexts/ProjectContext";
import { ChevronDown, Plus, Check } from "lucide-react";

export function ProjectSelector() {
    const { currentProject, projects, switchProject, createProject, loading } = useProject();
    const [isOpen, setIsOpen] = useState(false);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newProjectName, setNewProjectName] = useState("");

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProjectName.trim()) return;

        try {
            await createProject({ name: newProjectName });
            setNewProjectName("");
            setShowCreateForm(false);
            setIsOpen(false);
        } catch (error) {
            console.error('Error creating project:', error);
        }
    };

    if (loading) {
        return (
            <div className="px-3 py-2 mb-4">
                <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-md animate-pulse"></div>
            </div>
        );
    }

    return (
        <div className="px-3 py-2 mb-4 border-b">
            <div className="relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    <div className="flex items-center gap-2 min-w-0">
                        {currentProject?.logo ? (
                            <img src={currentProject.logo} alt="" className="w-6 h-6 rounded" />
                        ) : (
                            <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center">
                                <span className="text-white font-bold text-xs">
                                    {currentProject?.name?.charAt(0) || 'P'}
                                </span>
                            </div>
                        )}
                        <span className="truncate">{currentProject?.name || 'Selecione um projeto'}</span>
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-slate-800 border rounded-md shadow-lg z-50 max-h-64 overflow-y-auto">
                        {projects.map((project) => (
                            <button
                                key={project.id}
                                onClick={() => {
                                    switchProject(project.id);
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    {project.logo ? (
                                        <img src={project.logo} alt="" className="w-5 h-5 rounded" />
                                    ) : (
                                        <div className="w-5 h-5 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center">
                                            <span className="text-white font-bold text-xs">
                                                {project.name.charAt(0)}
                                            </span>
                                        </div>
                                    )}
                                    <span className="truncate">{project.name}</span>
                                </div>
                                {project.isActive && <Check className="w-4 h-4 text-blue-600" />}
                            </button>
                        ))}

                        <div className="border-t">
                            {!showCreateForm ? (
                                <button
                                    onClick={() => setShowCreateForm(true)}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span>Criar novo projeto</span>
                                </button>
                            ) : (
                                <form onSubmit={handleCreateProject} className="p-3">
                                    <input
                                        type="text"
                                        value={newProjectName}
                                        onChange={(e) => setNewProjectName(e.target.value)}
                                        placeholder="Nome do projeto"
                                        className="w-full px-3 py-2 text-sm border rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        autoFocus
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            type="submit"
                                            className="flex-1 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                        >
                                            Criar
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowCreateForm(false);
                                                setNewProjectName("");
                                            }}
                                            className="flex-1 px-3 py-1.5 text-sm border rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
