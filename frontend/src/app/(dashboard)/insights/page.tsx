"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function InsightsPage() {
    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Insights & Analytics</h1>
                <Button variant="outline">📊 Exportar Relatório</Button>
            </div>

            {/* Métricas Principais */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Visitantes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0</div>
                        <p className="text-xs text-green-600">+0% vs mês anterior</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Taxa de Conversão</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0%</div>
                        <p className="text-xs text-slate-500">Sem dados</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Receita</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">R$ 0,00</div>
                        <p className="text-xs text-slate-500">Este mês</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">CAC</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">R$ 0,00</div>
                        <p className="text-xs text-slate-500">Custo de Aquisição</p>
                    </CardContent>
                </Card>
            </div>

            {/* Performance por Canal */}
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Performance por Canal</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[
                            { canal: "Tráfego Orgânico", visitantes: 0, conversoes: 0, taxa: "0%" },
                            { canal: "Tráfego Pago", visitantes: 0, conversoes: 0, taxa: "0%" },
                            { canal: "Email Marketing", visitantes: 0, conversoes: 0, taxa: "0%" },
                            { canal: "Redes Sociais", visitantes: 0, conversoes: 0, taxa: "0%" },
                        ].map((item) => (
                            <div
                                key={item.canal}
                                className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                            >
                                <div className="flex-1">
                                    <h3 className="font-medium">{item.canal}</h3>
                                </div>
                                <div className="grid grid-cols-3 gap-8 text-sm">
                                    <div className="text-center">
                                        <div className="text-slate-500 text-xs mb-1">Visitantes</div>
                                        <div className="font-semibold">{item.visitantes}</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-slate-500 text-xs mb-1">Conversões</div>
                                        <div className="font-semibold">{item.conversoes}</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-slate-500 text-xs mb-1">Taxa</div>
                                        <div className="font-semibold">{item.taxa}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Experimentos Recentes */}
            <Card>
                <CardHeader>
                    <CardTitle>Experimentos Recentes</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">🧪</div>
                        <h3 className="text-lg font-semibold mb-2">Nenhum experimento concluído</h3>
                        <p className="text-slate-500 mb-6">
                            Crie experimentos no Laboratório para ver insights aqui
                        </p>
                        <Button variant="primary">Ir para Laboratório</Button>
                    </div>
                </CardContent>
            </Card>

            {/* Gráfico Placeholder */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Evolução de Métricas</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-64 flex items-center justify-center bg-slate-100 dark:bg-slate-900 rounded-lg">
                        <div className="text-center">
                            <div className="text-4xl mb-2">📈</div>
                            <p className="text-slate-500">Gráfico de evolução será exibido aqui</p>
                            <p className="text-xs text-slate-400 mt-2">
                                Quando houver dados suficientes
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
