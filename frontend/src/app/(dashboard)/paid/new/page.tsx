"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { fetchAPI } from "@/lib/api";

export default function NewCampaignPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        objective: "CONVERSIONS",
        budget: "",
        platform: "META",
        startDate: "",
        endDate: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
        setError("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await fetchAPI("/paid/campaigns", {
                method: "POST",
                body: JSON.stringify({
                    ...formData,
                    budget: parseFloat(formData.budget),
                }),
            });

            router.push("/paid");
        } catch (err: any) {
            setError(err.message || "Erro ao criar campanha");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Nova Campanha de Tráfego Pago</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Informações da Campanha</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-400 px-4 py-3 rounded">
                                {error}
                            </div>
                        )}

                        <Input
                            id="name"
                            label="Nome da Campanha"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Ex: Campanha Black Friday 2024"
                        />

                        <Select
                            id="platform"
                            label="Plataforma"
                            value={formData.platform}
                            onChange={handleChange}
                            required
                        >
                            <option value="META">Meta Ads (Facebook/Instagram)</option>
                            <option value="GOOGLE">Google Ads</option>
                            <option value="TIKTOK">TikTok Ads</option>
                            <option value="LINKEDIN">LinkedIn Ads</option>
                        </Select>

                        <Select
                            id="objective"
                            label="Objetivo da Campanha"
                            value={formData.objective}
                            onChange={handleChange}
                            required
                        >
                            <option value="CONVERSIONS">Conversões</option>
                            <option value="TRAFFIC">Tráfego</option>
                            <option value="AWARENESS">Reconhecimento de Marca</option>
                            <option value="ENGAGEMENT">Engajamento</option>
                            <option value="LEADS">Geração de Leads</option>
                        </Select>

                        <Input
                            id="budget"
                            label="Orçamento (R$)"
                            type="number"
                            step="0.01"
                            value={formData.budget}
                            onChange={handleChange}
                            required
                            placeholder="1000.00"
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                id="startDate"
                                label="Data de Início"
                                type="date"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                            />

                            <Input
                                id="endDate"
                                label="Data de Término"
                                type="date"
                                value={formData.endDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.push("/paid")}
                                className="flex-1"
                            >
                                Cancelar
                            </Button>
                            <Button type="submit" variant="primary" disabled={loading} className="flex-1">
                                {loading ? "Criando..." : "Criar Campanha"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
