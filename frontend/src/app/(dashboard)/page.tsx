"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { fetchAPI } from "@/lib/api";
import { useProject } from "@/contexts/ProjectContext";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState<string>("");
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const { currentProject, projects, switchProject, createProject, setIsOnboardingOpen, loading: projectsLoading } = useProject();

  useEffect(() => {
    // Get user info from localStorage
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const userData = JSON.parse(user);
        setUserName(userData.name || "");
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }

    // Load dashboard data only if there's a project selected
    if (currentProject) {
      loadDashboardData();
    }
  }, [currentProject]);

  const loadDashboardData = async () => {
    if (!currentProject) return;

    setLoading(true);
    try {
      // TODO: Replace with actual API calls filtered by projectId
      // const data = await fetchAPI(`/dashboard?projectId=${currentProject.id}`);
      setStats(null); // No fake data
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    try {
      await createProject({ name: newProjectName });
      setNewProjectName("");
      setShowCreateProject(false);
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Welcome Message - FIRST THING USER SEES */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 md:p-8 mb-6 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Boas-vindas ao Growfy{userName ? `, ${userName}` : ""}!
        </h1>
        <p className="text-blue-100">
          Responsável da conta: <span className="font-semibold text-white">{userName || "Usuário"}</span>
        </p>
      </div>

      {/* ONBOARDING RESUME ALERT - PERSISTENT */}
      {(!projectsLoading && (projects.length === 0 || (currentProject && !(currentProject as any).onboardingCompleted))) && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg p-4 mb-6 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-200 shadow-sm">
              <span className="font-bold text-xl">🚀</span>
            </div>
            <div>
              <h3 className="font-bold text-blue-900 dark:text-blue-100 text-lg">
                {projects.length === 0 ? "Vamos começar!" : "Configuração Pendente"}
              </h3>
              <p className="text-blue-700 dark:text-blue-300">
                {projects.length === 0
                  ? "Você ainda não configurou seu primeiro projeto. Clique ao lado para iniciar."
                  : <span>O projeto <span className="font-bold">{currentProject?.name}</span> precisa ser finalizado para liberar todos os recursos.</span>
                }
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOnboardingOpen(true)}
            className="whitespace-nowrap px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-md transition-all transform hover:scale-105"
          >
            {projects.length === 0 ? "Iniciar Configuração" : "Continuar Configuração"}
          </button>
        </div>
      )}

      {/* Project Selection Section */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Seus Projetos</h2>

        {projects.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Você ainda não tem nenhum projeto. Crie seu primeiro projeto para começar!
            </p>
            {/* Standard Create Project Button - NOT Onboarding */}
            <button
              onClick={() => setShowCreateProject(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Criar Novo Projeto (Simples)
            </button>
            <div className="mt-4">
              <p className="text-sm text-slate-500 mb-2">Ou use o assistente completo:</p>
              <button
                onClick={() => setIsOnboardingOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Iniciar Assistente de Configuração
              </button>
            </div>

            {/* Create Project Form */}
            {showCreateProject && (
              <form onSubmit={handleCreateProject} className="mt-6 p-4 border-2 border-blue-400 rounded-lg bg-blue-50 dark:bg-blue-950/20 max-w-md mx-auto">
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="Nome do projeto"
                  className="w-full px-4 py-2 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Criar Projeto
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateProject(false);
                      setNewProjectName("");
                    }}
                    className="flex-1 px-4 py-2 border rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Project Selector */}
            <div>
              <label className="block text-sm font-medium mb-2">Selecione seu projeto:</label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => switchProject(project.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${currentProject?.id === project.id
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50'
                      : 'border-slate-200 dark:border-slate-700 hover:border-blue-400'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {project.logo ? (
                        <img src={project.logo} alt="" className="w-10 h-10 rounded" />
                      ) : (
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center">
                          <span className="text-white font-bold">
                            {project.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{project.name}</p>
                        {project.description && (
                          <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                            {project.description}
                          </p>
                        )}
                      </div>
                      {currentProject?.id === project.id && (
                        <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Create New Project Button */}
            {!showCreateProject ? (
              <button
                onClick={() => setShowCreateProject(true)}
                className="w-full p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400"
              >
                <Plus className="w-5 h-5" />
                <span>Criar Novo Projeto</span>
              </button>
            ) : (
              <form onSubmit={handleCreateProject} className="p-4 border-2 border-blue-400 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="Nome do projeto"
                  className="w-full px-4 py-2 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Criar Projeto
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateProject(false);
                      setNewProjectName("");
                    }}
                    className="flex-1 px-4 py-2 border rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Dashboard Content - Only show if project is selected */}
      {currentProject ? (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border p-6">
            <h2 className="text-2xl font-bold mb-2">Dashboard Analytics</h2>
            <p className="text-slate-600 dark:text-slate-400">
              Projeto: <span className="font-semibold text-slate-900 dark:text-white">{currentProject.name}</span>
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-600 dark:text-slate-400">Carregando dados do projeto...</p>
            </div>
          ) : stats ? (
            <div>
              {/* Dashboard charts will go here when there's real data */}
              <p className="text-center text-slate-600 dark:text-slate-400 py-12">
                Dados do dashboard aparecerão aqui conforme você adicionar experimentos e métricas.
              </p>
            </div>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-900 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
                Nenhum dado disponível ainda para este projeto.
              </p>
              <p className="text-sm text-slate-500">
                Comece criando diagnósticos, hipóteses e experimentos para ver seus dados aqui!
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Selecione ou crie um projeto para visualizar o dashboard.
          </p>
        </div>
      )}
    </div>
  );
}
