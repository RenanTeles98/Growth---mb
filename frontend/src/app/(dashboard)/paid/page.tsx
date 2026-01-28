"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { fetchAPI } from "@/lib/api";

export default function PaidTrafficPage() {
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCampaigns();
    }, []);

    const loadCampaigns = async () => {
        try {
            const data = await fetchAPI("/paid/campaigns");
            setCampaigns(data);
        } catch (error) {
            console.error("Erro ao carregar campanhas:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Tráfego Pago</h1>
                <Link href="/paid/new">
                    <Button variant="primary">+ Nova Campanha</Button>
                </Link>
            </div>

            {/* Métricas Gerais */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Investimento Total</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">R$ 0,00</div>
                        <p className="text-xs text-slate-500">Este mês</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">ROAS</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">--</div>
                        <p className="text-xs text-slate-500">Return on Ad Spend</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Conversões</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0</div>
                        <p className="text-xs text-slate-500">Este mês</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">CPA Médio</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">R$ 0,00</div>
                        <p className="text-xs text-slate-500">Custo por aquisição</p>
                    </CardContent>
                </Card>
            </div>

            {/* Lista de Campanhas */}
            <Card>
                <CardHeader>
                    <CardTitle>Campanhas Ativas</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8 text-slate-500">Carregando...</div>
                    ) : campaigns.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">💰</div>
                            <h3 className="text-lg font-semibold mb-2">Nenhuma campanha criada</h3>
                            <p className="text-slate-500 mb-6">
                                Comece criando sua primeira campanha de tráfego pago
                            </p>
                            <Link href="/paid/new">
                                <Button variant="primary">Criar Primeira Campanha</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {campaigns.map((campaign: any) => (
                                <div
                                    key={campaign.id}
                                    className="border rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-semibold text-lg">{campaign.name}</h3>
                                            <p className="text-sm text-slate-500">{campaign.objective}</p>
                                        </div>
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                campaign.status === "ACTIVE"
                                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                                    : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                                            }`}
                                        >
                                            {campaign.status === "ACTIVE" ? "Ativa" : "Pausada"}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                                        <div>
                                            <span className="text-slate-500">Orçamento:</span>
                                            <span className="ml-2 font-medium">
                                                R$ {campaign.budget?.toFixed(2) || "0,00"}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-slate-500">Gasto:</span>
                                            <span className="ml-2 font-medium">R$ 0,00</span>
                                        </div>
                                        <div>
                                            <span className="text-slate-500">Conversões:</span>
                                            <span className="ml-2 font-medium">0</span>
                                        </div>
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
