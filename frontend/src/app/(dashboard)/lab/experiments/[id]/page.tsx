"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { fetchAPI } from "@/lib/api";

export default function ExperimentDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [experiment, setExperiment] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [showAddVariant, setShowAddVariant] = useState(false);
    const [analysisMethod, setAnalysisMethod] = useState<'FREQUENTIST' | 'BAYESIAN'>('FREQUENTIST');
    const [significance, setSignificance] = useState<any>(null);
    const [bayesian, setBayesian] = useState<any>(null);
    const [mvtResults, setMvtResults] = useState<any>(null);
    const [variantForm, setVariantForm] = useState({
        name: "",
        description: "",
        copy: "",
        targetAudience: "",
        imageUrl: "",
        videoUrl: "",
        creativeType: "TEXT",
        variables: {},
    });

    useEffect(() => {
        loadExperiment();
    }, [params.id]);

    const loadExperiment = async () => {
        try {
            const data = await fetchAPI(`/lab/experiments/${params.id}`);
            setExperiment(data);

            // Calculate both analyses if we have control and variant
            if (data.variants && data.variants.length >= 2) {
                await Promise.all([
                    calculateFrequentist(data.variants[0].id, data.variants[1].id),
                    calculateBayesian(data.variants[0].id, data.variants[1].id),
                ]);
            }

            // MVT analysis if more than 2 variants
            if (data.variants && data.variants.length > 2) {
                analyzeMVT();
            }
        } catch (error) {
            console.error("Erro ao carregar experimento:", error);
        } finally {
            setLoading(false);
        }
    };

    const calculateFrequentist = async (controlId: string, variantId: string) => {
        try {
            const result = await fetchAPI(`/lab/experiments/${params.id}/significance`, {
                method: 'GET',
                body: JSON.stringify({ controlId, variantId }),
            });
            setSignificance(result);
        } catch (error) {
            console.error("Erro ao calcular significância:", error);
        }
    };

    const calculateBayesian = async (controlId: string, variantId: string) => {
        try {
            const result = await fetchAPI(`/lab/experiments/${params.id}/bayesian`, {
                method: 'GET',
                body: JSON.stringify({ controlId, variantId }),
            });
            setBayesian(result);
        } catch (error) {
            console.error("Erro ao calcular Bayesian:", error);
        }
    };

    const analyzeMVT = async () => {
        try {
            const result = await fetchAPI(`/lab/experiments/${params.id}/mvt`);
            setMvtResults(result);
        } catch (error) {
            console.error("Erro ao analisar MVT:", error);
        }
    };

    const handleAddVariant = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await fetchAPI("/lab/variants", {
                method: "POST",
                body: JSON.stringify({
                    experimentId: params.id,
                    ...variantForm,
                }),
            });
            setShowAddVariant(false);
            setVariantForm({
                name: "",
                description: "",
                copy: "",
                targetAudience: "",
                imageUrl: "",
                videoUrl: "",
                creativeType: "TEXT",
                variables: {},
            });
            loadExperiment();
        } catch (error) {
            console.error("Erro ao criar variante:", error);
            alert("Erro ao criar variante");
        }
    };

    const updateStatus = async (status: string) => {
        try {
            await fetchAPI(`/lab/experiments/${params.id}`, {
                method: "PUT",
                body: JSON.stringify({ status }),
            });
            loadExperiment();
        } catch (error) {
            console.error("Erro ao atualizar status:", error);
        }
    };

    const getStatusBadge = (status: string) => {
        const badges = {
            PLANNED: { bg: "bg-slate-100 text-slate-800", label: "Planejado" },
            RUNNING: { bg: "bg-blue-100 text-blue-800", label: "Em Execução" },
            COMPLETED: { bg: "bg-green-100 text-green-800", label: "Concluído" },
            STOPPED: { bg: "bg-red-100 text-red-800", label: "Parado" },
        };
        return badges[status as keyof typeof badges] || badges.PLANNED;
    };

    const getBiasAlerts = () => {
        const alerts = [];

        if (experiment?.variants) {
            const totalImpressions = experiment.variants.reduce((sum: number, v: any) => sum + v.impressions, 0);

            if (totalImpressions < 1000) {
                alerts.push({
                    type: "warning",
                    message: "⚠️ Volume insuficiente: Menos de 1000 impressões. Resultados podem não ser confiáveis.",
                });
            }

            const daysSinceStart = experiment.startDate
                ? Math.floor((new Date().getTime() - new Date(experiment.startDate).getTime()) / (1000 * 60 * 60 * 24))
                : 0;

            if (daysSinceStart < 7 && experiment.status === "RUNNING") {
                alerts.push({
                    type: "info",
                    message: "ℹ️ Tempo insuficiente: Teste rodando há menos de 7 dias. Aguarde mais tempo para resultados confiáveis.",
                });
            }

            if (significance && significance.confidence < 95) {
                alerts.push({
                    type: "warning",
                    message: `⚠️ Baixa confiança estatística: ${significance.confidence.toFixed(1)}%. Necessário ≥95% para conclusão.`,
                });
            }
        }

        return alerts;
    };

    if (loading) {
        return (
            <div className="p-8">
                <div className="text-center py-12">Carregando...</div>
            </div>
        );
    }

    if (!experiment) {
        return (
            <div className="p-8">
                <div className="text-center py-12">Experimento não encontrado</div>
            </div>
        );
    }

    const statusBadge = getStatusBadge(experiment.status);
    const biasAlerts = getBiasAlerts();
    const currentAnalysis = analysisMethod === 'FREQUENTIST' ? significance : bayesian;

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">{experiment.name}</h1>
                    <p className="text-slate-500 mt-1">Tipo: {experiment.type}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => router.push("/lab")}>
                        ← Voltar
                    </Button>
                    {experiment.status === "PLANNED" && (
                        <Button variant="primary" onClick={() => updateStatus("RUNNING")}>
                            ▶️ Iniciar Teste
                        </Button>
                    )}
                    {experiment.status === "RUNNING" && (
                        <Button variant="outline" onClick={() => updateStatus("COMPLETED")}>
                            ⏹️ Finalizar Teste
                        </Button>
                    )}
                </div>
            </div>

            {/* Status and Info */}
            <Card className="mb-6">
                <CardContent className="pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <span className="text-sm text-slate-500">Status</span>
                            <div className={`mt-1 px-3 py-1 rounded-full text-sm font-medium inline-block ${statusBadge.bg}`}>
                                {statusBadge.label}
                            </div>
                        </div>
                        <div>
                            <span className="text-sm text-slate-500">Variável Testada</span>
                            <p className="font-medium">{experiment.testedVariable || "—"}</p>
                        </div>
                        <div>
                            <span className="text-sm text-slate-500">Início</span>
                            <p className="font-medium">
                                {experiment.startDate
                                    ? new Date(experiment.startDate).toLocaleDateString("pt-BR")
                                    : "—"}
                            </p>
                        </div>
                        <div>
                            <span className="text-sm text-slate-500">Duração</span>
                            <p className="font-medium">
                                {experiment.startDate
                                    ? `${Math.floor((new Date().getTime() - new Date(experiment.startDate).getTime()) / (1000 * 60 * 60 * 24))} dias`
                                    : "—"}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Bias Alerts */}
            {biasAlerts.length > 0 && (
                <div className="mb-6 space-y-2">
                    {biasAlerts.map((alert, index) => (
                        <div
                            key={index}
                            className={`p-4 rounded-lg border ${alert.type === "warning"
                                    ? "bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800"
                                    : "bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800"
                                }`}
                        >
                            <p className="text-sm">{alert.message}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Statistical Analysis */}
            {(significance || bayesian) && (
                <Card className="mb-6">
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle>Análise Estatística</CardTitle>
                            <Select
                                id="analysisMethod"
                                value={analysisMethod}
                                onChange={(e) => setAnalysisMethod(e.target.value as any)}
                            >
                                <option value="FREQUENTIST">Frequentista (Z-test)</option>
                                <option value="BAYESIAN">Bayesiana</option>
                            </Select>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {analysisMethod === 'FREQUENTIST' && significance && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div>
                                    <span className="text-sm text-slate-500">Taxa de Conversão (Controle)</span>
                                    <p className="text-2xl font-bold">{significance.controlRate.toFixed(2)}%</p>
                                </div>
                                <div>
                                    <span className="text-sm text-slate-500">Taxa de Conversão (Variante)</span>
                                    <p className="text-2xl font-bold">{significance.variantRate.toFixed(2)}%</p>
                                </div>
                                <div>
                                    <span className="text-sm text-slate-500">Melhoria</span>
                                    <p className={`text-2xl font-bold ${significance.improvement > 0 ? "text-green-600" : "text-red-600"}`}>
                                        {significance.improvement > 0 ? "+" : ""}{significance.improvement.toFixed(1)}%
                                    </p>
                                </div>
                                <div>
                                    <span className="text-sm text-slate-500">Confiança Estatística</span>
                                    <p className={`text-2xl font-bold ${significance.isSignificant ? "text-green-600" : "text-yellow-600"}`}>
                                        {significance.confidence.toFixed(1)}%
                                    </p>
                                    {significance.isSignificant && (
                                        <span className="text-xs text-green-600">✓ Significativo</span>
                                    )}
                                </div>
                            </div>
                        )}

                        {analysisMethod === 'BAYESIAN' && bayesian && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div>
                                    <span className="text-sm text-slate-500">Esperado (Controle)</span>
                                    <p className="text-2xl font-bold">{bayesian.controlExpected.toFixed(2)}%</p>
                                </div>
                                <div>
                                    <span className="text-sm text-slate-500">Esperado (Variante)</span>
                                    <p className="text-2xl font-bold">{bayesian.variantExpected.toFixed(2)}%</p>
                                </div>
                                <div>
                                    <span className="text-sm text-slate-500">Prob. de Vencer</span>
                                    <p className={`text-2xl font-bold ${bayesian.probabilityToBeatControl > 95 ? "text-green-600" : "text-yellow-600"}`}>
                                        {bayesian.probabilityToBeatControl.toFixed(1)}%
                                    </p>
                                </div>
                                <div>
                                    <span className="text-sm text-slate-500">Recomendação</span>
                                    <p className={`text-2xl font-bold ${bayesian.recommendation === 'SCALE' ? 'text-green-600' :
                                            bayesian.recommendation === 'CONTINUE' ? 'text-blue-600' :
                                                'text-red-600'
                                        }`}>
                                        {bayesian.recommendation}
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            {/* MVT Results */}
            {mvtResults && mvtResults.totalVariants > 2 && (
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Análise Multivariada (MVT)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-4">
                            <p className="text-sm text-slate-500 mb-2">Melhor Variante:</p>
                            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200">
                                <p className="font-bold text-lg">{mvtResults.bestVariant.name}</p>
                                <p className="text-green-600 font-semibold">
                                    {mvtResults.bestVariant.conversionRate.toFixed(2)}% conversão
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {mvtResults.variants.map((v: any) => (
                                <div key={v.id} className="border rounded-lg p-3">
                                    <p className="font-medium text-sm mb-1">{v.name}</p>
                                    <p className="text-lg font-bold">{v.conversionRate.toFixed(2)}%</p>
                                    <p className="text-xs text-slate-500">
                                        {v.impressions} impressões • {v.conversions} conversões
                                    </p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Variants */}
            <Card className="mb-6">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle>Variantes ({experiment.variants?.length || 0})</CardTitle>
                        <Button variant="outline" size="sm" onClick={() => setShowAddVariant(true)}>
                            + Adicionar Variante
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {showAddVariant && (
                        <form onSubmit={handleAddVariant} className="mb-6 p-4 border rounded-lg bg-slate-50 dark:bg-slate-900">
                            <h3 className="font-semibold mb-4">Nova Variante</h3>
                            <div className="space-y-4">
                                <Input
                                    id="name"
                                    label="Nome da Variante *"
                                    value={variantForm.name}
                                    onChange={(e) => setVariantForm({ ...variantForm, name: e.target.value })}
                                    required
                                    placeholder="Ex: Variante A, Controle"
                                />
                                <Textarea
                                    id="description"
                                    label="Descrição"
                                    value={variantForm.description}
                                    onChange={(e) => setVariantForm({ ...variantForm, description: e.target.value })}
                                    placeholder="Descreva as mudanças nesta variante..."
                                    rows={3}
                                />
                                <Textarea
                                    id="copy"
                                    label="Copy/Texto"
                                    value={variantForm.copy}
                                    onChange={(e) => setVariantForm({ ...variantForm, copy: e.target.value })}
                                    placeholder="Cole o texto/copy desta variante..."
                                    rows={3}
                                />
                                <Select
                                    id="creativeType"
                                    label="Tipo de Criativo"
                                    value={variantForm.creativeType}
                                    onChange={(e) => setVariantForm({ ...variantForm, creativeType: e.target.value })}
                                >
                                    <option value="TEXT">Texto</option>
                                    <option value="IMAGE">Imagem</option>
                                    <option value="VIDEO">Vídeo</option>
                                    <option value="MIXED">Misto</option>
                                </Select>
                                {(variantForm.creativeType === 'IMAGE' || variantForm.creativeType === 'MIXED') && (
                                    <Input
                                        id="imageUrl"
                                        label="URL da Imagem"
                                        value={variantForm.imageUrl}
                                        onChange={(e) => setVariantForm({ ...variantForm, imageUrl: e.target.value })}
                                        placeholder="https://..."
                                    />
                                )}
                                {(variantForm.creativeType === 'VIDEO' || variantForm.creativeType === 'MIXED') && (
                                    <Input
                                        id="videoUrl"
                                        label="URL do Vídeo"
                                        value={variantForm.videoUrl}
                                        onChange={(e) => setVariantForm({ ...variantForm, videoUrl: e.target.value })}
                                        placeholder="https://..."
                                    />
                                )}
                                <Input
                                    id="targetAudience"
                                    label="Público-Alvo"
                                    value={variantForm.targetAudience}
                                    onChange={(e) => setVariantForm({ ...variantForm, targetAudience: e.target.value })}
                                    placeholder="Ex: Mulheres 25-34 anos"
                                />
                                <div className="flex gap-2">
                                    <Button type="button" variant="outline" onClick={() => setShowAddVariant(false)}>
                                        Cancelar
                                    </Button>
                                    <Button type="submit" variant="primary">
                                        Criar Variante
                                    </Button>
                                </div>
                            </div>
                        </form>
                    )}

                    {experiment.variants && experiment.variants.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {experiment.variants.map((variant: any) => (
                                <div key={variant.id} className="border rounded-lg p-4">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="font-semibold text-lg">{variant.name}</h3>
                                        {variant.isWinner && (
                                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                                🏆 Vencedor
                                            </span>
                                        )}
                                    </div>

                                    {variant.description && (
                                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                                            {variant.description}
                                        </p>
                                    )}

                                    {/* Creative Preview */}
                                    {variant.imageUrl && (
                                        <div className="mb-3">
                                            <img
                                                src={variant.imageUrl}
                                                alt={variant.name}
                                                className="w-full h-40 object-cover rounded"
                                            />
                                        </div>
                                    )}

                                    <div className="grid grid-cols-3 gap-3 text-center">
                                        <div>
                                            <p className="text-xs text-slate-500">Impressões</p>
                                            <p className="text-lg font-bold">{variant.impressions.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500">Cliques</p>
                                            <p className="text-lg font-bold">{variant.clicks.toLocaleString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500">Conversões</p>
                                            <p className="text-lg font-bold">{variant.conversions.toLocaleString()}</p>
                                        </div>
                                    </div>

                                    <div className="mt-3 pt-3 border-t text-sm">
                                        <p className="text-slate-500">
                                            Taxa de Conversão: <strong>
                                                {variant.impressions > 0
                                                    ? ((variant.conversions / variant.impressions) * 100).toFixed(2)
                                                    : 0}%
                                            </strong>
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-slate-500">
                            Nenhuma variante criada ainda
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Hypothesis Link */}
            {experiment.hypothesis && (
                <Card>
                    <CardHeader>
                        <CardTitle>Hipótese Original</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="font-medium mb-2">{experiment.hypothesis.problem}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            {experiment.hypothesis.assumption}
                        </p>
                        {experiment.hypothesis.diagnosis && (
                            <div className="mt-4 pt-4 border-t text-sm">
                                <span className="text-slate-500">Diagnóstico: </span>
                                <span>{experiment.hypothesis.diagnosis.bottleneck}</span>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
