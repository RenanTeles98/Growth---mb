"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fetchAPI } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function DecisionsPage() {
    const router = useRouter();
    const [recommendations, setRecommendations] = useState([]);
    const [winners, setWinners] = useState([]);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("recommendations");

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [recsData, winnersData, historyData] = await Promise.all([
                fetchAPI("/decisions/recommendations"),
                fetchAPI("/decisions/winners"),
                fetchAPI("/decisions/history"),
            ]);
            setRecommendations(recsData);
            setWinners(winnersData);
            setHistory(historyData);
        } catch (error) {
            console.error("Erro ao carregar dados:", error);
        } finally {
            setLoading(false);
        }
    };

    const getActionBadge = (action: string) => {
        const badges = {
            SCALE: { bg: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", label: "🚀 Escalar", icon: "🚀" },
            ITERATE: { bg: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", label: "🔄 Iterar", icon: "🔄" },
            DISCARD: { bg: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", label: "🗑️ Descartar", icon: "🗑️" },
        };
        return badges[action as keyof typeof badges] || badges.ITERATE;
    };

    return (
        <div className="p-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Centro de Decisão</h1>
                <p className="text-slate-500 mt-1">
                    Recomendações baseadas em dados para escalar, iterar ou descartar
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Recomendações Ativas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{recommendations.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Experimentos Vencedores</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{winners.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Decisões Tomadas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{history.length}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b">
                <button
                    onClick={() => setActiveTab("recommendations")}
                    className={`px-4 py-2 font-medium border-b-2 transition-colors ${activeTab === "recommendations"
                            ? "border-blue-600 text-blue-600"
                            : "border-transparent text-slate-500 hover:text-slate-700"
                        }`}
                >
                    Recomendações ({recommendations.length})
                </button>
                <button
                    onClick={() => setActiveTab("winners")}
                    className={`px-4 py-2 font-medium border-b-2 transition-colors ${activeTab === "winners"
                            ? "border-blue-600 text-blue-600"
                            : "border-transparent text-slate-500 hover:text-slate-700"
                        }`}
                >
                    Vencedores ({winners.length})
                </button>
                <button
                    onClick={() => setActiveTab("history")}
                    className={`px-4 py-2 font-medium border-b-2 transition-colors ${activeTab === "history"
                            ? "border-blue-600 text-blue-600"
                            : "border-transparent text-slate-500 hover:text-slate-700"
                        }`}
                >
                    Histórico ({history.length})
                </button>
            </div>

            {/* Recommendations Tab */}
            {activeTab === "recommendations" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Recomendações Baseadas em Dados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 text-slate-500">Carregando...</div>
                        ) : recommendations.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">🎯</div>
                                <h3 className="text-lg font-semibold mb-2">Nenhuma recomendação disponível</h3>
                                <p className="text-slate-500 mb-6">
                                    Complete experimentos para receber recomendações automáticas
                                </p>
                                <Button variant="primary" onClick={() => router.push("/lab")}>
                                    Ir para Laboratório
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {recommendations.map((rec: any) => {
                                    const actionBadge = getActionBadge(rec.action);
                                    return (
                                        <div
                                            key={rec.experimentId}
                                            className="border rounded-lg p-6 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${actionBadge.bg}`}>
                                                            {actionBadge.label}
                                                        </span>
                                                        {rec.channel && (
                                                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                                                                {rec.channel}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <h3 className="font-semibold text-lg mb-1">{rec.hypothesisProblem}</h3>
                                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                                        Experimento: {rec.experimentName}
                                                    </p>
                                                </div>
                                                <div className="text-right ml-4">
                                                    <div className={`text-2xl font-bold ${rec.improvement > 0 ? "text-green-600" : "text-red-600"}`}>
                                                        {rec.improvement > 0 ? "+" : ""}{rec.improvement.toFixed(1)}%
                                                    </div>
                                                    <span className="text-xs text-slate-500">{rec.confidence.toFixed(1)}% confiança</span>
                                                </div>
                                            </div>

                                            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-4">
                                                <p className="text-sm font-medium mb-1">💡 Raciocínio:</p>
                                                <p className="text-sm text-slate-700 dark:text-slate-300">{rec.reasoning}</p>
                                            </div>

                                            <div className="flex gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => router.push(`/lab/experiments/${rec.experimentId}`)}
                                                >
                                                    Ver Experimento
                                                </Button>
                                                {rec.action === "SCALE" && (
                                                    <Button variant="primary" size="sm">
                                                        Escalar Agora
                                                    </Button>
                                                )}
                                                {rec.action === "ITERATE" && (
                                                    <Button variant="outline" size="sm">
                                                        Criar Iteração
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            {/* Winners Tab */}
            {activeTab === "winners" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Experimentos Vencedores 🏆</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 text-slate-500">Carregando...</div>
                        ) : winners.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">🏆</div>
                                <h3 className="text-lg font-semibold mb-2">Nenhum vencedor ainda</h3>
                                <p className="text-slate-500">
                                    Complete experimentos e marque variantes vencedoras
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {winners.map((exp: any) => (
                                    <div
                                        key={exp.id}
                                        className="border rounded-lg p-6 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                                        onClick={() => router.push(`/lab/experiments/${exp.id}`)}
                                    >
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-semibold text-lg mb-2">{exp.name}</h3>
                                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                                                    {exp.hypothesis?.problem}
                                                </p>
                                                <div className="flex gap-2">
                                                    {exp.variants
                                                        .filter((v: any) => v.isWinner)
                                                        .map((winner: any) => (
                                                            <span
                                                                key={winner.id}
                                                                className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm"
                                                            >
                                                                🏆 {winner.name}
                                                            </span>
                                                        ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            {/* History Tab */}
            {activeTab === "history" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Histórico de Decisões</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-8 text-slate-500">Carregando...</div>
                        ) : history.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">📋</div>
                                <h3 className="text-lg font-semibold mb-2">Nenhuma decisão registrada</h3>
                                <p className="text-slate-500">
                                    Decisões documentadas aparecerão aqui
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {history.map((item: any) => (
                                    <div key={item.id} className="border-l-4 border-blue-500 pl-4 py-2">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="font-medium">{item.keyLearning}</p>
                                                <p className="text-sm text-slate-500">
                                                    {item.experiment?.name} • {new Date(item.createdAt).toLocaleDateString("pt-BR")}
                                                </p>
                                            </div>
                                            <span
                                                className={`px-2 py-1 rounded text-xs ${item.result === "VALIDATED"
                                                        ? "bg-green-100 text-green-800"
                                                        : item.result === "INVALIDATED"
                                                            ? "bg-red-100 text-red-800"
                                                            : "bg-yellow-100 text-yellow-800"
                                                    }`}
                                            >
                                                {item.result}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
