"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { fetchAPI } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function QualityControlPage() {
    const router = useRouter();
    const [alerts, setAlerts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAlerts();
    }, []);

    const loadAlerts = async () => {
        try {
            const data = await fetchAPI("/quality/alerts");
            setAlerts(data);
        } catch (error) {
            console.error("Erro ao carregar alertas:", error);
        } finally {
            setLoading(false);
        }
    };

    const getSeverityBadge = (severity: string) => {
        const badges = {
            ERROR: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300",
            WARNING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300",
            INFO: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-300",
        };
        return badges[severity as keyof typeof badges] || badges.INFO;
    };

    const getTypeIcon = (type: string) => {
        const icons: Record<string, string> = {
            VOLUME: "📊",
            TIME: "⏰",
            STATISTICAL: "📈",
            SEASONAL: "🗓️",
        };
        return icons[type] || "⚠️";
    };

    const groupedAlerts = alerts.reduce((acc: any, alert) => {
        if (!acc[alert.severity]) {
            acc[alert.severity] = [];
        }
        acc[alert.severity].push(alert);
        return acc;
    }, {});

    return (
        <div className="p-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Controle de Qualidade</h1>
                <p className="text-slate-500 mt-1">
                    Alertas automáticos e quality gates para experimentos
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Alertas Críticos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            {groupedAlerts.ERROR?.length || 0}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Avisos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">
                            {groupedAlerts.WARNING?.length || 0}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Informativos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">
                            {groupedAlerts.INFO?.length || 0}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Quality Gates Info */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Quality Gates Configurados</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="border-l-4 border-blue-500 pl-4">
                            <h3 className="font-semibold mb-2">📊 Volume Mínimo</h3>
                            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                                <li>• 1.000 impressões totais</li>
                                <li>• 50 conversões por variante</li>
                            </ul>
                        </div>
                        <div className="border-l-4 border-green-500 pl-4">
                            <h3 className="font-semibold mb-2">⏰ Duração Mínima</h3>
                            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                                <li>• 7 dias de teste</li>
                                <li>• Máximo recomendado: 30 dias</li>
                            </ul>
                        </div>
                        <div className="border-l-4 border-purple-500 pl-4">
                            <h3 className="font-semibold mb-2">📈 Confiança Estatística</h3>
                            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                                <li>• Mínimo: 95% de confiança</li>
                                <li>• P-value &lt; 0.05</li>
                            </ul>
                        </div>
                        <div className="border-l-4 border-orange-500 pl-4">
                            <h3 className="font-semibold mb-2">🗓️ Viés Sazonal</h3>
                            <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                                <li>• Detecção de fim de semana</li>
                                <li>• Alertas para períodos sazonais</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Alerts */}
            <Card>
                <CardHeader>
                    <CardTitle>Alertas Ativos ({alerts.length})</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8 text-slate-500">Carregando...</div>
                    ) : alerts.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">✅</div>
                            <h3 className="text-lg font-semibold mb-2">Nenhum alerta ativo</h3>
                            <p className="text-slate-500">
                                Todos os experimentos estão dentro dos padrões de qualidade
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {/* Critical Alerts */}
                            {groupedAlerts.ERROR && groupedAlerts.ERROR.length > 0 && (
                                <div>
                                    <h3 className="font-semibold text-red-600 mb-3">🚨 Críticos</h3>
                                    <div className="space-y-2">
                                        {groupedAlerts.ERROR.map((alert: any, index: number) => (
                                            <div
                                                key={index}
                                                className={`border-2 rounded-lg p-4 ${getSeverityBadge(alert.severity)}`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <span className="text-2xl">{getTypeIcon(alert.type)}</span>
                                                    <div className="flex-1">
                                                        <p className="font-medium">{alert.message}</p>
                                                        {alert.experimentId && (
                                                            <button
                                                                onClick={() => router.push(`/lab/experiments/${alert.experimentId}`)}
                                                                className="text-sm underline mt-2 hover:opacity-80"
                                                            >
                                                                Ver experimento →
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Warnings */}
                            {groupedAlerts.WARNING && groupedAlerts.WARNING.length > 0 && (
                                <div>
                                    <h3 className="font-semibold text-yellow-600 mb-3">⚠️ Avisos</h3>
                                    <div className="space-y-2">
                                        {groupedAlerts.WARNING.map((alert: any, index: number) => (
                                            <div
                                                key={index}
                                                className={`border rounded-lg p-4 ${getSeverityBadge(alert.severity)}`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <span className="text-xl">{getTypeIcon(alert.type)}</span>
                                                    <div className="flex-1">
                                                        <p className="text-sm">{alert.message}</p>
                                                        {alert.experimentId && (
                                                            <button
                                                                onClick={() => router.push(`/lab/experiments/${alert.experimentId}`)}
                                                                className="text-xs underline mt-1 hover:opacity-80"
                                                            >
                                                                Ver experimento →
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Info */}
                            {groupedAlerts.INFO && groupedAlerts.INFO.length > 0 && (
                                <div>
                                    <h3 className="font-semibold text-blue-600 mb-3">ℹ️ Informativos</h3>
                                    <div className="space-y-2">
                                        {groupedAlerts.INFO.map((alert: any, index: number) => (
                                            <div
                                                key={index}
                                                className={`border rounded-lg p-3 ${getSeverityBadge(alert.severity)}`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <span className="text-lg">{getTypeIcon(alert.type)}</span>
                                                    <p className="text-sm flex-1">{alert.message}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
