"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import Link from "next/link";
import { useState, useEffect } from "react";
import { fetchAPI } from "@/lib/api";
import { useRouter, useSearchParams } from "next/navigation";

export default function NewHypothesisPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const diagnosisId = searchParams.get('diagnosisId');

  const [loading, setLoading] = useState(false);
  const [diagnoses, setDiagnoses] = useState([]);
  const [selectedDiagnosis, setSelectedDiagnosis] = useState<any>(null);
  const [formData, setFormData] = useState({
    diagnosisId: diagnosisId || "",
    problem: "",
    assumption: "",
    proposedAction: "",
    expectedResult: "",
    primaryMetric: "",
    channel: "",
    expectedImpact: "",
  });

  useEffect(() => {
    loadDiagnoses();
  }, []);

  useEffect(() => {
    if (diagnosisId) {
      loadDiagnosisDetails(diagnosisId);
    }
  }, [diagnosisId]);

  const loadDiagnoses = async () => {
    try {
      const data = await fetchAPI("/diagnosis");
      setDiagnoses(data);
    } catch (error) {
      console.error("Erro ao carregar diagnósticos:", error);
    }
  };

  const loadDiagnosisDetails = async (id: string) => {
    try {
      const data = await fetchAPI(`/diagnosis/${id}`);
      setSelectedDiagnosis(data);
      setFormData(prev => ({
        ...prev,
        diagnosisId: id,
        problem: data.bottleneck || "",
      }));
    } catch (error) {
      console.error("Erro ao carregar diagnóstico:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });

    if (id === "diagnosisId" && value) {
      loadDiagnosisDetails(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.diagnosisId) {
      alert("⚠️ Você precisa selecionar um diagnóstico antes de criar uma hipótese!");
      return;
    }

    setLoading(true);
    try {
      await fetchAPI("/lab/hypotheses", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          expectedImpact: formData.expectedImpact ? parseFloat(formData.expectedImpact) : undefined,
        }),
      });
      router.push("/lab");
    } catch (error: any) {
      console.error("Erro ao criar hipótese:", error);
      if (error.error === "DIAGNOSIS_REQUIRED") {
        alert("⚠️ " + error.message + "\n\n" + error.hint);
        router.push("/diagnosis");
      } else {
        alert("Erro ao criar hipótese: " + (error.message || "Erro desconhecido"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Nova Hipótese</h1>
          <p className="text-slate-500 mt-1">
            Crie uma hipótese baseada em um diagnóstico
          </p>
        </div>
        <Link href="/lab">
          <Button variant="outline">Cancelar</Button>
        </Link>
      </div>

      {diagnoses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold mb-2">Nenhum diagnóstico encontrado</h3>
            <p className="text-slate-500 mb-6">
              Você precisa criar um diagnóstico antes de criar uma hipótese
            </p>
            <Link href="/diagnosis">
              <Button variant="primary">Criar Diagnóstico</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <form onSubmit={handleSubmit}>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Diagnóstico Base</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select
                id="diagnosisId"
                label="Selecione o Diagnóstico *"
                value={formData.diagnosisId}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um diagnóstico...</option>
                {diagnoses.map((d: any) => (
                  <option key={d.id} value={d.id}>
                    [{d.funnelStage}] {d.bottleneck}
                  </option>
                ))}
              </Select>

              {selectedDiagnosis && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Contexto do Diagnóstico:</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Gargalo:</strong> {selectedDiagnosis.bottleneck}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Métrica Limitante:</strong> {selectedDiagnosis.limitingMetric}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Definição da Hipótese</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                id="problem"
                label="Problema Identificado *"
                value={formData.problem}
                onChange={handleChange}
                required
                placeholder="Descreva o problema específico que você quer resolver..."
                rows={3}
              />

              <Textarea
                id="assumption"
                label="Premissa/Suposição *"
                value={formData.assumption}
                onChange={handleChange}
                required
                placeholder="Se fizermos X, então Y acontecerá porque Z..."
                rows={3}
              />

              <Textarea
                id="proposedAction"
                label="Ação Proposta *"
                value={formData.proposedAction}
                onChange={handleChange}
                required
                placeholder="Descreva a ação específica que você vai tomar..."
                rows={3}
              />

              <Textarea
                id="expectedResult"
                label="Resultado Esperado *"
                value={formData.expectedResult}
                onChange={handleChange}
                required
                placeholder="O que você espera que aconteça após implementar a ação..."
                rows={3}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Métricas e Canal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  id="primaryMetric"
                  label="Métrica Principal *"
                  value={formData.primaryMetric}
                  onChange={handleChange}
                  required
                  placeholder="Ex: Taxa de Conversão, CTR, CAC"
                />

                <Input
                  id="expectedImpact"
                  label="Impacto Esperado (%)"
                  type="number"
                  step="0.1"
                  value={formData.expectedImpact}
                  onChange={handleChange}
                  placeholder="Ex: 15"
                />
              </div>

              <Select
                id="channel"
                label="Canal"
                value={formData.channel}
                onChange={handleChange}
              >
                <option value="">Selecione um canal...</option>
                <option value="INSTAGRAM">Instagram</option>
                <option value="FACEBOOK">Facebook</option>
                <option value="META_ADS">Meta Ads</option>
                <option value="GOOGLE_ADS">Google Ads</option>
                <option value="EMAIL">Email</option>
                <option value="WEBSITE">Website</option>
                <option value="OTHER">Outro</option>
              </Select>
            </CardContent>
          </Card>

          <div className="flex gap-4 mt-6">
            <Link href="/lab" className="flex-1">
              <Button type="button" variant="outline" className="w-full">
                Cancelar
              </Button>
            </Link>
            <Button type="submit" variant="primary" disabled={loading} className="flex-1">
              {loading ? "Criando..." : "Criar Hipótese"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
