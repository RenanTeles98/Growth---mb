"use client";

import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "react-beautiful-dnd";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fetchAPI } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function PrioritizationPage() {
    const router = useRouter();
    const [hypotheses, setHypotheses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isDirty, setIsDirty] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadHypotheses();
    }, []);

    const loadHypotheses = async () => {
        try {
            const data = await fetchAPI("/prioritization/ranked");
            setHypotheses(data);
            setIsDirty(false);
        } catch (error) {
            console.error("Erro ao carregar hipóteses:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDragEnd = (result: DropResult) => {
        if (!result.destination) return;

        const items = Array.from(hypotheses);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);

        setHypotheses(items);
        setIsDirty(true);
    };

    const saveOrder = async () => {
        setSaving(true);
        try {
            const hypothesisIds = hypotheses.map(h => h.id);
            await fetchAPI("/prioritization/reorder", {
                method: "POST",
                body: JSON.stringify({ hypothesisIds }),
            });
            setIsDirty(false);
            alert("Ordem salva com sucesso!");
        } catch (error) {
            console.error("Erro ao salvar ordem:", error);
            alert("Erro ao salvar ordem");
        } finally {
            setSaving(false);
        }
    };

    const resetOrder = () => {
        loadHypotheses();
    };

    const getStatusBadge = (status: string) => {
        const badges = {
            PENDING: { bg: "bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200", label: "Pendente" },
            TESTING: { bg: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200", label: "Em Teste" },
            VALIDATED: { bg: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200", label: "Validada" },
            INVALIDATED: { bg: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200", label: "Invalidada" },
        };
        return badges[status as keyof typeof badges] || badges.PENDING;
    };

    const getScoreColor = (score: number) => {
        if (score >= 8) return "text-green-600 dark:text-green-400";
        if (score >= 6) return "text-blue-600 dark:text-blue-400";
        if (score >= 4) return "text-yellow-600 dark:text-yellow-400";
        return "text-red-600 dark:text-red-400";
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Priorização de Hipóteses</h1>
                    <p className="text-slate-500 mt-1">
                        Arraste e solte para reordenar manualmente ou use o score ICE
                    </p>
                </div>
                {isDirty && (
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={resetOrder} disabled={saving}>
                            Cancelar
                        </Button>
                        <Button variant="primary" onClick={saveOrder} disabled={saving}>
                            {saving ? "Salvando..." : "💾 Salvar Ordem"}
                        </Button>
                    </div>
                )}
            </div>

            {/* ICE Explanation */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Sistema de Priorização ICE</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="border-l-4 border-blue-500 pl-4">
                            <h3 className="font-semibold mb-1">Impact (Impacto)</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Quanto essa hipótese pode impactar a métrica principal?
                            </p>
                        </div>
                        <div className="border-l-4 border-green-500 pl-4">
                            <h3 className="font-semibold mb-1">Confidence (Confiança)</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Qual sua confiança de que isso funcionará?
                            </p>
                        </div>
                        <div className="border-l-4 border-purple-500 pl-4">
                            <h3 className="font-semibold mb-1">Ease (Facilidade)</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Quão fácil é implementar essa hipótese?
                            </p>
                        </div>
                    </div>
                    <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-900 rounded">
                        <p className="text-sm">
                            <strong>Score ICE = (Impact + Confidence + Ease) / 3</strong>
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            🟢 ≥8: Alta prioridade | 🔵 6-7.9: Média prioridade | 🟡 4-5.9: Baixa prioridade | 🔴 &lt;4: Muito baixa
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Hypotheses List with Drag and Drop */}
            {loading ? (
                <div className="text-center py-12">Carregando...</div>
            ) : hypotheses.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center">
                        <div className="text-6xl mb-4">🎯</div>
                        <h3 className="text-lg font-semibold mb-2">Nenhuma hipótese encontrada</h3>
                        <p className="text-slate-500 mb-6">
                            Crie hipóteses no Laboratório para priorizá-las aqui
                        </p>
                        <Button variant="primary" onClick={() => router.push("/lab/new")}>
                            + Criar Hipótese
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle>Hipóteses Ranqueadas ({hypotheses.length})</CardTitle>
                            <div className="text-sm text-slate-500">
                                {isDirty ? "⚠️ Ordem não salva" : "✓ Ordem salva"}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <DragDropContext onDragEnd={handleDragEnd}>
                            <Droppable droppableId="hypotheses">
                                {(provided, snapshot) => (
                                    <div
                                        {...provided.droppableProps}
                                        ref={provided.innerRef}
                                        className={`space-y-3 ${snapshot.isDraggingOver ? "bg-blue-50 dark:bg-blue-900/10 rounded-lg p-2" : ""
                                            }`}
                                    >
                                        {hypotheses.map((hypothesis, index) => {
                                            const statusBadge = getStatusBadge(hypothesis.status);
                                            const scoreColor = getScoreColor(hypothesis.iceScore || 0);

                                            return (
                                                <Draggable
                                                    key={hypothesis.id}
                                                    draggableId={hypothesis.id}
                                                    index={index}
                                                >
                                                    {(provided, snapshot) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            className={`border rounded-lg p-4 bg-white dark:bg-slate-800 transition-all ${snapshot.isDragging
                                                                    ? "shadow-2xl ring-2 ring-blue-500 rotate-2"
                                                                    : "hover:shadow-md"
                                                                }`}
                                                        >
                                                            <div className="flex items-start gap-4">
                                                                {/* Drag Handle */}
                                                                <div className="flex-shrink-0 text-2xl cursor-grab active:cursor-grabbing">
                                                                    ⋮⋮
                                                                </div>

                                                                {/* Priority Number */}
                                                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center font-bold text-blue-600 dark:text-blue-300">
                                                                    {index + 1}
                                                                </div>

                                                                {/* Content */}
                                                                <div className="flex-1">
                                                                    <div className="flex justify-between items-start mb-2">
                                                                        <h3 className="font-semibold text-lg">
                                                                            {hypothesis.problem}
                                                                        </h3>
                                                                        <div className="flex gap-2 items-center">
                                                                            <span className={`text-2xl font-bold ${scoreColor}`}>
                                                                                {hypothesis.iceScore?.toFixed(1) || "—"}
                                                                            </span>
                                                                            <span
                                                                                className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge.bg}`}
                                                                            >
                                                                                {statusBadge.label}
                                                                            </span>
                                                                        </div>
                                                                    </div>

                                                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                                                                        {hypothesis.assumption}
                                                                    </p>

                                                                    <div className="flex gap-4 text-xs text-slate-500">
                                                                        {hypothesis.channel && (
                                                                            <span>📢 {hypothesis.channel}</span>
                                                                        )}
                                                                        {hypothesis.primaryMetric && (
                                                                            <span>📊 {hypothesis.primaryMetric}</span>
                                                                        )}
                                                                        {hypothesis.diagnosis && (
                                                                            <span>
                                                                                🔍{" "}
                                                                                <a
                                                                                    href={`/diagnosis/${hypothesis.diagnosis.id}`}
                                                                                    className="underline hover:text-blue-600"
                                                                                    onClick={(e) => e.stopPropagation()}
                                                                                >
                                                                                    {hypothesis.diagnosis.bottleneck}
                                                                                </a>
                                                                            </span>
                                                                        )}
                                                                        {hypothesis.experiments?.length > 0 && (
                                                                            <span>
                                                                                🧪 {hypothesis.experiments.length} experimento(s)
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </Draggable>
                                            );
                                        })}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </DragDropContext>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
