"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { fetchAPI } from "@/lib/api";

export default function FunnelPage() {
    const [funnelData, setFunnelData] = useState<any[]>([]);
    const [comparison, setComparison] = useState<any[]>([]);
    const [byChannel, setByChannel] = useState<any[]>([]);
    const [conversionRates, setConversionRates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedChannel, setSelectedChannel] = useState("ALL");
    const [period, setPeriod] = useState("30");

    useEffect(() => {
        loadData();
    }, [selectedChannel, period]);

    const loadData = async () => {
        try {
            const channelFilter = selectedChannel !== "ALL" ? `&channel=${selectedChannel}` : "";

            const [funnel, comp, channels, rates] = await Promise.all([
                fetchAPI(`/funnel/metrics?${channelFilter}`),
                fetchAPI(`/funnel/comparison?days=${period}`),
                fetchAPI(`/funnel/by-channel`),
                fetchAPI(`/funnel/conversion-rates?${channelFilter}`),
            ]);

            setFunnelData(funnel);
            setComparison(comp);
            setByChannel(channels);
            setConversionRates(rates);
        } catch (error) {
            console.error("Erro ao carregar dados do funil:", error);
        } finally {
            setLoading(false);
        }
    };

    const getFunnelStageColor = (stage: string) => {
        const colors: Record<string, string> = {
            ACQUISITION: "bg-blue-500",
            ACTIVATION: "bg-green-500",
            CONVERSION: "bg-yellow-500",
            RETENTION: "bg-purple-500",
            REVENUE: "bg-pink-500",
        };
        return colors[stage] || "bg-slate-500";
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

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Funil de Crescimento</h1>
                    <p className="text-slate-500 mt-1">
                        Visualização e análise do funil AARRR
                    </p>
                </div>
            </div>

            {/* Filters */}
            <Card className="mb-6">
                <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                            id="channel"
                            label="Canal"
                            value={selectedChannel}
                            onChange={(e) => setSelectedChannel(e.target.value)}
                        >
                            <option value="ALL">Todos os canais</option>
                            <option value="INSTAGRAM">Instagram</option>
                            <option value="META_ADS">Meta Ads</option>
                            <option value="GOOGLE_ADS">Google Ads</option>
                            <option value="EMAIL">Email</option>
                            <option value="WEBSITE">Website</option>
                        </Select>
                        <Select
                            id="period"
                            label="Período de Comparação"
                            value={period}
                            onChange={(e) => setPeriod(e.target.value)}
                        >
                            <option value="7">Últimos 7 dias</option>
                            <option value="30">Últimos 30 dias</option>
                            <option value="90">Últimos 90 dias</option>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {loading ? (
                <div className="text-center py-12">Carregando...</div>
            ) : (
                <>
                    {/* Funnel Visualization */}
                    <Card className="mb-6">
                        <CardHeader>
                            <CardTitle>Funil AARRR</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {funnelData.length === 0 ? (
                                <div className="text-center py-12">
                                    <div className="text-6xl mb-4">📊</div>
                                    <h3 className="text-lg font-semibold mb-2">Sem dados de funil</h3>
                                    <p className="text-slate-500 mb-6">
                                        Conecte suas integrações para começar a coletar métricas
                                    </p>
                                    <Button variant="primary" onClick={() => window.location.href = "/integrations"}>
                                        Ir para Integrações
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {funnelData.map((stage: any, index: number) => {
                                        const width = 100 - (index * 15);
                                        const color = getFunnelStageColor(stage.stage);

                                        return (
                                            <div key={stage.stage} className="flex items-center gap-4">
                                                <div className="w-32 text-right">
                                                    <p className="font-medium">{getFunnelStageLabel(stage.stage)}</p>
                                                </div>
                                                <div className="flex-1">
                                                    <div
                                                        className={`${color} text-white px-6 py-4 rounded-r-lg flex justify-between items-center transition-all hover:opacity-90`}
                                                        style={{ width: `${width}%` }}
                                                    >
                                                        <span className="font-bold text-lg">
                                                            {stage.total.toLocaleString()}
                                                        </span>
                                                        {index > 0 && conversionRates[index - 1] && (
                                                            <span className="text-sm opacity-90">
                                                                {conversionRates[index - 1].rate.toFixed(1)}% conversão
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Temporal Comparison */}
                    {comparison.length > 0 && (
                        <Card className="mb-6">
                            <CardHeader>
                                <CardTitle>Comparação Temporal ({period} dias)</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                    {comparison.map((comp: any) => (
                                        <div key={comp.stage} className="border rounded-lg p-4">
                                            <p className="text-sm text-slate-500 mb-1">
                                                {getFunnelStageLabel(comp.stage)}
                                            </p>
                                            <p className="text-2xl font-bold mb-2">
                                                {comp.current.toLocaleString()}
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className={`text-sm font-medium ${comp.change > 0
                                                            ? "text-green-600"
                                                            : comp.change < 0
                                                                ? "text-red-600"
                                                                : "text-slate-500"
                                                        }`}
                                                >
                                                    {comp.change > 0 ? "↑" : comp.change < 0 ? "↓" : "→"}{" "}
                                                    {Math.abs(comp.change).toFixed(1)}%
                                                </span>
                                                <span className="text-xs text-slate-400">
                                                    vs {comp.previous.toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* By Channel */}
                    {byChannel.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Performance por Canal</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {byChannel.map((channel: any) => (
                                        <div key={channel.channel} className="border rounded-lg p-4">
                                            <div className="flex justify-between items-center mb-3">
                                                <h3 className="font-semibold text-lg">{channel.channel}</h3>
                                                <span className="text-2xl font-bold text-blue-600">
                                                    {channel.total.toLocaleString()}
                                                </span>
                                            </div>
                                            <div className="grid grid-cols-5 gap-2 text-sm">
                                                {Object.entries(channel.stages).map(([stage, value]: [string, any]) => (
                                                    <div key={stage} className="text-center">
                                                        <p className="text-slate-500 text-xs">
                                                            {getFunnelStageLabel(stage)}
                                                        </p>
                                                        <p className="font-medium">{value.toLocaleString()}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </>
            )}
        </div>
    );
}
