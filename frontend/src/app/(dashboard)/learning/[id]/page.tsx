"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fetchAPI } from "@/lib/api";

export default function LearningDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [learning, setLearning] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadLearning();
    }, [params.id]);

    const loadLearning = async () => {
        try {
            const data = await fetchAPI(`/learning/${params.id}`);
            setLearning(data);
        } catch (error) {
            console.error("Erro ao carregar aprendizado:", error);
        } finally {
            setLoading(false);
        }
    };

    const getResultBadge = (result: string) => {
        const badges = {
            VALIDATED: { bg: "bg-green-100 text-green-800", label: "✓ Validado" },
            INVALIDATED: { bg: "bg-red-100 text-red-800", label: "✗ Invalidado" },
            INCONCLUSIVE: { bg: "bg-yellow-100 text-yellow-800", label: "? Inconclusivo" },
        };
        return badges[result as keyof typeof badges] || { bg: "bg-slate-100", label: result };
    };

    if (loading) {
        return (
            <div className="p-8">
                <div className="text-center py-12">Carregando...</div>
            </div>
        );
    }

    if (!learning) {
        return (
            <div className="p-8">
                <div className="text-center py-12">Aprendizado não encontrado</div>
            </div>
        );
    }

    const resultBadge = getResultBadge(learning.result);

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Detalhes do Aprendizado</h1>
                <Button variant="outline" onClick={() => router.push("/learning")}>
                    ← Voltar
                </Button>
            </div>

            <Card className="mb-6">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${resultBadge.bg}`}>
                                {resultBadge.label}
                            </span>
                            <CardTitle className="text-2xl">{learning.keyLearning}</CardTitle>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold text-lg mb-2 text-green-700 dark:text-green-400">
                            ✓ O que repetir
                        </h3>
                        <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                            {learning.whatToRepeat}
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-2 text-red-700 dark:text-red-400">
                            ✗ O que evitar
                        </h3>
                        <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                            {learning.whatToAvoid}
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-2 text-blue-700 dark:text-blue-400">
                            → Próximo passo
                        </h3>
                        <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                            {learning.nextStep}
                        </p>
                    </div>

                    <div className="pt-4 border-t text-sm text-slate-500">
                        Documentado em: {new Date(learning.createdAt).toLocaleDateString("pt-BR", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                        })}
                    </div>
                </CardContent>
            </Card>

            {learning.experiment && (
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Experimento Relacionado</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div>
                                <span className="font-semibold">Nome:</span> {learning.experiment.name}
                            </div>
                            <div>
                                <span className="font-semibold">Tipo:</span> {learning.experiment.type}
                            </div>
                            {learning.experiment.startDate && (
                                <div>
                                    <span className="font-semibold">Período:</span>{" "}
                                    {new Date(learning.experiment.startDate).toLocaleDateString("pt-BR")}
                                    {learning.experiment.endDate &&
                                        ` - ${new Date(learning.experiment.endDate).toLocaleDateString("pt-BR")}`}
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}

            {learning.hypothesis && (
                <Card>
                    <CardHeader>
                        <CardTitle>Hipótese Original</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div>
                                <span className="font-semibold">Problema:</span>
                                <p className="text-slate-700 dark:text-slate-300 mt-1">
                                    {learning.hypothesis.problem}
                                </p>
                            </div>
                            {learning.hypothesis.channel && (
                                <div>
                                    <span className="font-semibold">Canal:</span> {learning.hypothesis.channel}
                                </div>
                            )}
                            {learning.hypothesis.primaryMetric && (
                                <div>
                                    <span className="font-semibold">Métrica Principal:</span>{" "}
                                    {learning.hypothesis.primaryMetric}
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
