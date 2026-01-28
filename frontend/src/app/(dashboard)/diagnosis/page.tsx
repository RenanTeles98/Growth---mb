"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { fetchAPI } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function DiagnosisPage() {
    const router = useRouter();
    const [diagnoses, setDiagnoses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        bottleneck: "",
        limitingMetric: "",
        funnelStage: "ACQUISITION",
        observations: "",
    });

    useEffect(() => {
        loadDiagnoses();
    }, []);

    const loadDiagnoses = async () => {
        try {
            const data = await fetchAPI("/diagnosis");
            setDiagnoses(data);
        } catch (error) {
            console.error("Erro ao carregar diagnósticos:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await fetchAPI("/diagnosis", {
                method: "POST",
                body: JSON.stringify(formData),
            });
            setShowForm(false);
            setFormData({
                bottleneck: "",
                limitingMetric: "",
                funnelStage: "ACQUISITION",
                observations: "",
            });
            loadDiagnoses();
        } catch (error) {
            console.error("Erro ao criar diagnóstico:", error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Diagnóstico</h1>
                    <p className="text-slate-500 mt-1">
                        Identifique gargalos antes de criar hipóteses
                    </p>
                </div>
                <Button variant="primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Cancelar" : "+ Novo Diagnóstico"}
                </Button>
            </div>

            {/* Funnel Visualization */}
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Funil de Crescimento</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-3 gap-6">
                        <div className="text-center p-6 border-2 border-blue-200 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                            <div className="text-4xl mb-2">🎯</div>
                            <h3 className="font-semibold text-lg mb-2">Aquisição</h3>
                            <div className="text-3xl font-bold mb-1">0</div>
                            <p className="text-sm text-slate-500">Visitantes</p>
                        </div>
                        <div className="text-center p-6 border-2 border-green-200 rounded-lg bg-green-50 dark:bg-green-900/20">
                            <div className="text-4xl mb-2">💰</div>
                            <h3 className="font-semibold text-lg mb-2">Conversão</h3>
                            <div className="text-3xl font-bold mb-1">0%</div>
                            <p className="text-sm text-slate-500">Taxa de conversão</p>
                        </div>
                        <div className="text-center p-6 border-2 border-purple-200 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                            <div className="text-4xl mb-2">🔄</div>
                            <h3 className="font-semibold text-lg mb-2">Retenção</h3>
                            <div className="text-3xl font-bold mb-1">0%</div>
                            <p className="text-sm text-slate-500">Usuários ativos</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Diagnosis Form */}
            {showForm && (
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Novo Diagnóstico</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Select
                                id="funnelStage"
                                label="Etapa do Funil"
                                value={formData.funnelStage}
                                onChange={handleChange}
                                required
                            >
                                <option value="ACQUISITION">Aquisição</option>
                                <option value="CONVERSION">Conversão</option>
                                <option value="RETENTION">Retenção</option>
                            </Select>

                            <Input
                                id="bottleneck"
                                label="Gargalo Identificado"
                                value={formData.bottleneck}
                                onChange={handleChange}
                                required
                                placeholder="Ex: Baixa taxa de cliques no Instagram"
                            />

                            <Input
                                id="limitingMetric"
                                label="Métrica Limitante"
                                value={formData.limitingMetric}
                                onChange={handleChange}
                                required
                                placeholder="Ex: CTR, Taxa de Conversão, CAC"
                            />

                            <Textarea
                                id="observations"
                                label="Observações Qualitativas"
                                value={formData.observations}
                                onChange={handleChange}
                                placeholder="Descreva o contexto, dados observados, possíveis causas..."
                                rows={4}
                            />

                            <div className="flex gap-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowForm(false)}
                                    className="flex-1"
                                >
                                    Cancelar
                                </Button>
                                <Button type="submit" variant="primary" className="flex-1">
                                    Salvar Diagnóstico
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* Diagnosis History */}
            <Card>
                <CardHeader>
                    <CardTitle>Histórico de Diagnósticos</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8 text-slate-500">Carregando...</div>
                    ) : diagnoses.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🔍</div>
                            <h3 className="text-lg font-semibold mb-2">Nenhum diagnóstico criado</h3>
                            <p className="text-slate-500 mb-6">
                                Comece identificando um gargalo no seu funil de crescimento
                            </p>
                            <Button variant="primary" onClick={() => setShowForm(true)}>
                                Criar Primeiro Diagnóstico
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {diagnoses.map((diagnosis: any) => (
                                <div
                                    key={diagnosis.id}
                                    className="border rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                                    onClick={() => router.push(`/diagnosis/${diagnosis.id}`)}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span
                                                className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${diagnosis.funnelStage === "ACQUISITION"
                                                        ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                                        : diagnosis.funnelStage === "CONVERSION"
                                                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                                            : "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                                                    }`}
                                            >
                                                {diagnosis.funnelStage === "ACQUISITION"
                                                    ? "Aquisição"
                                                    : diagnosis.funnelStage === "CONVERSION"
                                                        ? "Conversão"
                                                        : "Retenção"}
                                            </span>
                                            <h3 className="font-semibold text-lg">{diagnosis.bottleneck}</h3>
                                            <p className="text-sm text-slate-500">
                                                Métrica: {diagnosis.limitingMetric}
                                            </p>
                                        </div>
                                        <div className="text-right text-sm text-slate-500">
                                            {new Date(diagnosis.createdAt).toLocaleDateString("pt-BR")}
                                        </div>
                                    </div>
                                    {diagnosis.observations && (
                                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                                            {diagnosis.observations}
                                        </p>
                                    )}
                                    {diagnosis.hypotheses && diagnosis.hypotheses.length > 0 && (
                                        <div className="mt-3 pt-3 border-t">
                                            <p className="text-xs text-slate-500">
                                                {diagnosis.hypotheses.length} hipótese(s) criada(s)
                                            </p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
