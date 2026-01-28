"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { fetchAPI } from "@/lib/api";

export default function HeadDashboardPage() {
    const [northStar, setNorthStar] = useState<any>(null);
    const [funnelData, setFunnelData] = useState<any[]>([]);
    const [decisions, setDecisions] = useState<any[]>([]);
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showNorthStarForm, setShowNorthStarForm] = useState(false);
    const [northStarForm, setNorthStarForm] = useState({
        metricName: "",
        value: 0,
        target: 0,
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [ns, funnel, decs, recs] = await Promise.all([
                fetchAPI("/funnel/north-star").catch(() => null),
                fetchAPI("/funnel/metrics").catch(() => []),
                fetchAPI("/decisions/history").catch(() => []),
                fetchAPI("/decisions/recommendations").catch(() => []),
            ]);
            setNorthStar(ns);
            setFunnelData(funnel);
            setDecisions(decs.slice(0, 5)); // Last 5
            setRecommendations(recs.slice(0, 3)); // Top 3
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateNorthStar = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await fetchAPI("/funnel/north-star", {
                method: "POST",
                body: JSON.stringify(northStarForm),
            });
            setShowNorthStarForm(false);
            loadData();
        } catch (error) {
            console.error("Erro ao atualizar North Star:", error);
            alert("Erro ao atualizar métrica");
        }
    };

    const getFunnelStageLabel = (stage: string) => {
        const labels: Record<string, string> = {
            ACQUISITION: "Aquisição",
            ACTIVATION: "Ativação",
            CONVERSION: "Conversão",
            RETENTION: "Retenção",
            REVENUE: "Receita",
        };
        return labels[stage] || stage;
    };

    const getNorthStarProgress = () => {
        if (!northStar || !northStar.target) return 0;
        return (northStar.value / northStar.target) * 100;
    };

    return (
        <div className="p-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Head of Growth Dashboard</h1>
                <p className="text-slate-500 mt-1">
                    Visão estratégica e controle de foco
                </p>
            </div>

            {/* North Star Metric */}
            <Card className="mb-6 border-2 border-blue-500">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-2xl">⭐ North Star Metric</CardTitle>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowNorthStarForm(!showNorthStarForm)}
                        >
                            {showNorthStarForm ? "Cancelar" : "Atualizar"}
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {showNorthStarForm ? (
                        <form onSubmit={handleUpdateNorthStar} className="space-y-4">
                            <Input
                                id="metricName"
                                label="Nome da Métrica"
                                value={northStarForm.metricName}
                                onChange={(e) => setNorthStarForm({ ...northStarForm, metricName: e.target.value })}
                                required
                                placeholder="Ex: MRR, Usuários Ativos, Conversões"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    id="value"
                                    label="Valor Atual"
                                    type="number"
                                    value={northStarForm.value}
                                    onChange={(e) => setNorthStarForm({ ...northStarForm, value: parseFloat(e.target.value) })}
                                    required
                                />
                                <Input
                                    id="target"
                                    label="Meta"
                                    type="number"
                                    value={northStarForm.target}
                                    onChange={(e) => setNorthStarForm({ ...northStarForm, target: parseFloat(e.target.value) })}
                                    required
                                />
                            </div>
                            <Button type="submit" variant="primary">
                                Salvar Métrica
                            </Button>
                        </form>
                    ) : northStar ? (
                        <div>
                            <div className="flex justify-between items-end mb-4">
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">{northStar.metricName}</p>
                                    <p className="text-5xl font-bold">{northStar.value.toLocaleString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-slate-500">Meta</p>
                                    <p className="text-2xl font-semibold text-blue-600">
                                        {northStar.target.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4">
                                <div
                                    className="bg-blue-600 h-4 rounded-full transition-all"
                                    style={{ width: `${Math.min(getNorthStarProgress(), 100)}%` }}
                                />
                            </div>
                            <p className="text-sm text-slate-500 mt-2">
                                {getNorthStarProgress().toFixed(1)}% da meta
                            </p>
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-slate-500 mb-4">Nenhuma North Star Metric definida</p>
                            <Button variant="primary" onClick={() => setShowNorthStarForm(true)}>
                                Definir Métrica
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Macro Funnel */}
                <Card>
                    <CardHeader>
                        <CardTitle>Funil Macro (AARRR)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {funnelData.length === 0 ? (
                            <div className="text-center py-8 text-slate-500">
                                Conecte integrações para ver dados
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {funnelData.map((stage: any) => (
                                    <div key={stage.stage} className="flex justify-between items-center">
                                        <span className="text-sm font-medium">
                                            {getFunnelStageLabel(stage.stage)}
                                        </span>
                                        <span className="text-lg font-bold">
                                            {stage.total.toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Top Recommendations */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recomendações Prioritárias</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {recommendations.length === 0 ? (
                            <div className="text-center py-8 text-slate-500">
                                Nenhuma recomendação ativa
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {recommendations.map((rec: any) => (
                                    <div key={rec.experimentId} className="border-l-4 border-blue-500 pl-3 py-2">
                                        <div className="flex justify-between items-start mb-1">
                                            <p className="font-medium text-sm">{rec.hypothesisProblem.substring(0, 60)}...</p>
                                            <span className={`text-xs px-2 py-1 rounded ${rec.action === 'SCALE' ? 'bg-green-100 text-green-800' :
                                                    rec.action === 'ITERATE' ? 'bg-blue-100 text-blue-800' :
                                                        'bg-red-100 text-red-800'
                                                }`}>
                                                {rec.action}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500">
                                            {rec.improvement > 0 ? '+' : ''}{rec.improvement.toFixed(1)}% • {rec.confidence.toFixed(0)}% confiança
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Strategic Decisions Log */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Log de Decisões Estratégicas</CardTitle>
                </CardHeader>
                <CardContent>
                    {decisions.length === 0 ? (
                        <div className="text-center py-8 text-slate-500">
                            Nenhuma decisão registrada
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {decisions.map((decision: any) => (
                                <div key={decision.id} className="flex items-start gap-4 pb-3 border-b last:border-0">
                                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-500 mt-2" />
                                    <div className="flex-1">
                                        <p className="font-medium">{decision.keyLearning}</p>
                                        <div className="flex gap-3 mt-1 text-xs text-slate-500">
                                            <span>{new Date(decision.createdAt).toLocaleDateString("pt-BR")}</span>
                                            <span>•</span>
                                            <span className={
                                                decision.result === 'VALIDATED' ? 'text-green-600' :
                                                    decision.result === 'INVALIDATED' ? 'text-red-600' :
                                                        'text-yellow-600'
                                            }>
                                                {decision.result}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Focus Control */}
            <Card>
                <CardHeader>
                    <CardTitle>Controle de Foco</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="border rounded-lg p-4 text-center">
                            <p className="text-sm text-slate-500 mb-2">Experimentos Ativos</p>
                            <p className="text-3xl font-bold text-blue-600">
                                {recommendations.length}
                            </p>
                            <p className="text-xs text-slate-400 mt-1">Máx recomendado: 3-5</p>
                        </div>
                        <div className="border rounded-lg p-4 text-center">
                            <p className="text-sm text-slate-500 mb-2">Taxa de Validação</p>
                            <p className="text-3xl font-bold text-green-600">
                                {decisions.length > 0
                                    ? ((decisions.filter((d: any) => d.result === 'VALIDATED').length / decisions.length) * 100).toFixed(0)
                                    : 0}%
                            </p>
                            <p className="text-xs text-slate-400 mt-1">Meta: &gt;70%</p>
                        </div>
                        <div className="border rounded-lg p-4 text-center">
                            <p className="text-sm text-slate-500 mb-2">Ciclo Médio</p>
                            <p className="text-3xl font-bold text-purple-600">14d</p>
                            <p className="text-xs text-slate-400 mt-1">Diagnóstico → Decisão</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
