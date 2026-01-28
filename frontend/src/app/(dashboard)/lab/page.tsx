"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { fetchAPI } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LabPage() {
  const router = useRouter();
  const [hypotheses, setHypotheses] = useState([]);
  const [filteredHypotheses, setFilteredHypotheses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    loadHypotheses();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [statusFilter, hypotheses]);

  const loadHypotheses = async () => {
    try {
      const data = await fetchAPI("/lab/hypotheses");
      setHypotheses(data);
      setFilteredHypotheses(data);
    } catch (error) {
      console.error("Erro ao carregar hipóteses:", error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...hypotheses];

    if (statusFilter !== "ALL") {
      filtered = filtered.filter((h: any) => h.status === statusFilter);
    }

    setFilteredHypotheses(filtered);
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      DRAFT: { bg: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200", label: "Rascunho" },
      PRIORITIZED: { bg: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", label: "Priorizada" },
      TESTING: { bg: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200", label: "Em Teste" },
      VALIDATED: { bg: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", label: "Validada" },
      INVALIDATED: { bg: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", label: "Invalidada" },
    };
    return badges[status as keyof typeof badges] || badges.DRAFT;
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-600 dark:text-green-400";
    if (score >= 6) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const stats = {
    total: hypotheses.length,
    draft: hypotheses.filter((h: any) => h.status === "DRAFT").length,
    prioritized: hypotheses.filter((h: any) => h.status === "PRIORITIZED").length,
    testing: hypotheses.filter((h: any) => h.status === "TESTING").length,
    validated: hypotheses.filter((h: any) => h.status === "VALIDATED").length,
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Laboratório de Hipóteses</h1>
          <p className="text-slate-500 mt-1">
            Gerencie e teste suas hipóteses de crescimento
          </p>
        </div>
        <Button variant="primary" onClick={() => router.push("/lab/new")}>
          + Nova Hipótese
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-500">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-500">Rascunho</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-600">{stats.draft}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-500">Priorizadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.prioritized}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-500">Em Teste</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.testing}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-500">Validadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.validated}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Select
                id="statusFilter"
                label="Filtrar por Status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">Todos os status</option>
                <option value="DRAFT">Rascunho</option>
                <option value="PRIORITIZED">Priorizada</option>
                <option value="TESTING">Em Teste</option>
                <option value="VALIDATED">Validada</option>
                <option value="INVALIDATED">Invalidada</option>
              </Select>
            </div>
            <Button variant="outline" onClick={() => router.push("/prioritization")}>
              🎯 Ver Priorização
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Hypotheses List */}
      <Card>
        <CardHeader>
          <CardTitle>Hipóteses ({filteredHypotheses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-slate-500">Carregando...</div>
          ) : filteredHypotheses.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🧪</div>
              <h3 className="text-lg font-semibold mb-2">
                {hypotheses.length === 0
                  ? "Nenhuma hipótese criada"
                  : "Nenhuma hipótese encontrada"}
              </h3>
              <p className="text-slate-500 mb-6">
                {hypotheses.length === 0
                  ? "Comece criando um diagnóstico e depois uma hipótese"
                  : "Tente ajustar os filtros"}
              </p>
              {hypotheses.length === 0 && (
                <div className="flex gap-4 justify-center">
                  <Button variant="outline" onClick={() => router.push("/diagnosis")}>
                    Criar Diagnóstico
                  </Button>
                  <Button variant="primary" onClick={() => router.push("/lab/new")}>
                    Criar Hipótese
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredHypotheses.map((hypothesis: any) => {
                const statusBadge = getStatusBadge(hypothesis.status);
                return (
                  <div
                    key={hypothesis.id}
                    className="border rounded-lg p-6 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                    onClick={() => router.push(`/lab/${hypothesis.id}`)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex gap-2 mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge.bg}`}>
                            {statusBadge.label}
                          </span>
                          {hypothesis.channel && (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                              {hypothesis.channel}
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{hypothesis.problem}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                          {hypothesis.assumption}
                        </p>
                      </div>
                      {hypothesis.iceScore && (
                        <div className="text-right ml-4">
                          <div className={`text-3xl font-bold ${getScoreColor(hypothesis.iceScore)}`}>
                            {hypothesis.iceScore.toFixed(1)}
                          </div>
                          <span className="text-xs text-slate-500">ICE Score</span>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-slate-500 font-medium">Métrica Principal:</span>
                        <p className="text-slate-700 dark:text-slate-300">{hypothesis.primaryMetric}</p>
                      </div>
                      {hypothesis.expectedImpact && (
                        <div>
                          <span className="text-slate-500 font-medium">Impacto Esperado:</span>
                          <p className="text-slate-700 dark:text-slate-300">{hypothesis.expectedImpact}%</p>
                        </div>
                      )}
                    </div>

                    {hypothesis.diagnosis && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-slate-500">🔍 Diagnóstico:</span>
                          <span className="text-slate-700 dark:text-slate-300">
                            {hypothesis.diagnosis.bottleneck}
                          </span>
                        </div>
                      </div>
                    )}
                    {hypothesis.experiments && hypothesis.experiments.length > 0 && (
                        <div className="mt-3 pt-3 border-t text-sm">
                            <p className="text-slate-500 mb-2">
                                🧪 {hypothesis.experiments.length} experimento(s)
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {hypothesis.experiments.map((exp: any) => (
                                    <button
                                        key={exp.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            router.push(`/lab/experiments/${exp.id}`);
                                        }}
                                        className="px-2 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded text-xs hover:bg-blue-200 dark:hover:bg-blue-800"
                                    >
                                        {exp.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
