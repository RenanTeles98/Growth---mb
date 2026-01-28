"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fetchAPI } from "@/lib/api";

export default function IntegrationsPage() {
    const [dataSources, setDataSources] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDataSources();
    }, []);

    const loadDataSources = async () => {
        try {
            const data = await fetchAPI("/integrations/sources");
            setDataSources(data);
        } catch (error) {
            console.error("Erro ao carregar integrações:", error);
        } finally {
            setLoading(false);
        }
    };

    const connectInstagram = async () => {
        try {
            const redirectUri = `${window.location.origin}/integrations/callback/instagram`;
            const response = await fetchAPI(`/integrations/instagram/oauth-url?redirectUri=${encodeURIComponent(redirectUri)}`);
            window.location.href = response.url;
        } catch (error) {
            console.error("Erro ao conectar Instagram:", error);
            alert("Erro ao conectar Instagram");
        }
    };

    const connectMetaAds = async () => {
        try {
            const redirectUri = `${window.location.origin}/integrations/callback/meta-ads`;
            const response = await fetchAPI(`/integrations/meta-ads/oauth-url?redirectUri=${encodeURIComponent(redirectUri)}`);
            window.location.href = response.url;
        } catch (error) {
            console.error("Erro ao conectar Meta Ads:", error);
            alert("Erro ao conectar Meta Ads");
        }
    };

    const syncDataSource = async (id: string, platform: string) => {
        try {
            const endpoint = platform === "INSTAGRAM" ? "instagram" : "meta-ads";
            await fetchAPI(`/integrations/${endpoint}/sync`, {
                method: "POST",
                body: JSON.stringify({ dataSourceId: id }),
            });
            alert("Sincronização iniciada com sucesso!");
            loadDataSources();
        } catch (error) {
            console.error("Erro ao sincronizar:", error);
            alert("Erro ao sincronizar dados");
        }
    };

    const getStatusBadge = (status: string) => {
        const badges = {
            ACTIVE: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
            ERROR: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
            DISCONNECTED: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
        };
        return badges[status as keyof typeof badges] || badges.DISCONNECTED;
    };

    return (
        <div className="p-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Integrações</h1>
                <p className="text-slate-500 mt-1">
                    Conecte suas fontes de dados para análise automática
                </p>
            </div>

            {/* Available Integrations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <span className="text-2xl">📸</span>
                            Instagram
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                            Conecte sua conta do Instagram para importar métricas de alcance, impressões e engajamento.
                        </p>
                        <Button variant="primary" onClick={connectInstagram}>
                            Conectar Instagram
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <span className="text-2xl">💰</span>
                            Meta Ads
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                            Conecte sua conta do Meta Ads para importar métricas de campanhas, conversões e ROAS.
                        </p>
                        <Button variant="primary" onClick={connectMetaAds}>
                            Conectar Meta Ads
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Connected Data Sources */}
            <Card>
                <CardHeader>
                    <CardTitle>Fontes de Dados Conectadas</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8 text-slate-500">Carregando...</div>
                    ) : dataSources.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🔌</div>
                            <h3 className="text-lg font-semibold mb-2">Nenhuma integração conectada</h3>
                            <p className="text-slate-500">
                                Conecte suas contas acima para começar a importar dados
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {dataSources.map((source: any) => (
                                <div
                                    key={source.id}
                                    className="border rounded-lg p-4 flex justify-between items-center"
                                >
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-semibold text-lg">
                                                {source.platform === "INSTAGRAM" ? "📸 Instagram" : "💰 Meta Ads"}
                                            </h3>
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(source.status)}`}>
                                                {source.status === "ACTIVE" ? "Ativo" : source.status === "ERROR" ? "Erro" : "Desconectado"}
                                            </span>
                                        </div>
                                        <p className="text-sm text-slate-500">
                                            {source.lastSync
                                                ? `Última sincronização: ${new Date(source.lastSync).toLocaleString("pt-BR")}`
                                                : "Nunca sincronizado"}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => syncDataSource(source.id, source.platform)}
                                        >
                                            🔄 Sincronizar
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
