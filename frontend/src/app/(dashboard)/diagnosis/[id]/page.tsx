"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fetchAPI } from "@/lib/api";

export default function DiagnosisDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [diagnosis, setDiagnosis] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDiagnosis();
    }, [params.id]);

    const loadDiagnosis = async () => {
        try {
            const data = await fetchAPI(`/diagnosis/${params.id}`);
            setDiagnosis(data);
        } catch (error) {
            console.error("Erro ao carregar diagnóstico:", error);
        } finally {
            setLoading(false);
        }
    };

    const createHypothesis = () => {
        router.push(`/lab/new?diagnosisId=${params.id}`);
    };

    if (loading) {
        return (
            <div className="p-8">
                <div className="text-center py-12">Carregando...</div>
            </div>
        );
    }

    if (!diagnosis) {
        return (
            <div className="p-8">
                <div className="text-center py-12">Diagnóstico não encontrado</div>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Detalhes do Diagnóstico</h1>
                <Button variant="outline" onClick={() => router.push("/diagnosis")}>
                    ← Voltar
                </Button>
            </div>

            <Card className="mb-6">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <span
                                className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${diagnosis.funnelStage === "ACQUISITION"
                                        ? "bg-blue-100 text-blue-800"
                                        : diagnosis.funnelStage === "CONVERSION"
                                            ? "bg-green-100 text-green-800"
                                            : "bg-purple-100 text-purple-800"
                                    }`}
                            >
                                {diagnosis.funnelStage === "ACQUISITION"
                                    ? "Aquisição"
                                    : diagnosis.funnelStage === "CONVERSION"
                                        ? "Conversão"
                                        : "Retenção"}
                            </span>
                            <CardTitle className="text-2xl">{diagnosis.bottleneck}</CardTitle>
                        </div>
                        <Button variant="primary" onClick={createHypothesis}>
                            + Criar Hipótese
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-1">Métrica Limitante</h3>
                        <p className="text-slate-600 dark:text-slate-400">{diagnosis.limitingMetric}</p>
                    </div>

                    {diagnosis.observations && (
                        <div>
                            <h3 className="font-semibold mb-1">Observações</h3>
                            <p className="text-slate-600 dark:text-slate-400">{diagnosis.observations}</p>
                        </div>
                    )}

                    <div className="text-sm text-slate-500 pt-4 border-t">
                        Criado em: {new Date(diagnosis.createdAt).toLocaleDateString("pt-BR", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                        })}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Hipóteses Criadas</CardTitle>
                </CardHeader>
                <CardContent>
                    {diagnosis.hypotheses && diagnosis.hypotheses.length > 0 ? (
                        <div className="space-y-3">
                            {diagnosis.hypotheses.map((hypothesis: any) => (
                                <div
                                    key={hypothesis.id}
                                    className="border rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                                    onClick={() => router.push(`/lab/${hypothesis.id}`)}
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-semibold">{hypothesis.problem}</h3>
                                            <p className="text-sm text-slate-500 mt-1">
                                                Status: {hypothesis.status}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <div className="text-4xl mb-3">💡</div>
                            <p className="text-slate-500 mb-4">Nenhuma hipótese criada ainda</p>
                            <Button variant="primary" onClick={createHypothesis}>
                                Criar Primeira Hipótese
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
