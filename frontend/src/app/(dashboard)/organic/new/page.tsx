"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { fetchAPI } from "@/lib/api";

export default function NewContentPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        scheduledDate: "",
        platform: "Instagram",
        status: "DRAFT",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await fetchAPI("/organic/content", {
                method: "POST",
                body: JSON.stringify({
                    ...formData,
                    scheduledDate: formData.scheduledDate ? new Date(formData.scheduledDate).toISOString() : null,
                }),
            });
            router.push("/organic");
        } catch (error) {
            console.error("Erro ao criar conteúdo:", error);
            alert("Erro ao criar conteúdo");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col p-8 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50">
            <div className="flex items-center justify-between mb-8 max-w-2xl mx-auto w-full">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Novo Conteúdo</h1>
                    <p className="text-muted-foreground mt-1 text-slate-500">
                        Crie e agende uma nova publicação
                    </p>
                </div>
                <Link href="/organic">
                    <Button variant="ghost">Cancelar</Button>
                </Link>
            </div>

            <div className="max-w-2xl mx-auto w-full">
                <Card>
                    <CardContent className="space-y-6 pt-6">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="title" className="text-sm font-medium">
                                    Título
                                </label>
                                <input
                                    id="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="flex h-10 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-800"
                                    placeholder="Ex: Post sobre novo produto"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="description" className="text-sm font-medium">
                                    Descrição / Legenda
                                </label>
                                <textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={5}
                                    className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-800"
                                    placeholder="Escreva a legenda do post..."
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="platform" className="text-sm font-medium">
                                        Plataforma
                                    </label>
                                    <select
                                        id="platform"
                                        value={formData.platform}
                                        onChange={handleChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-800"
                                    >
                                        <option>Instagram</option>
                                        <option>Facebook</option>
                                        <option>LinkedIn</option>
                                        <option>Twitter</option>
                                        <option>TikTok</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="scheduledDate" className="text-sm font-medium">
                                        Data de Publicação
                                    </label>
                                    <input
                                        id="scheduledDate"
                                        type="datetime-local"
                                        value={formData.scheduledDate}
                                        onChange={handleChange}
                                        className="flex h-10 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-800"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="status" className="text-sm font-medium">
                                    Status
                                </label>
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="flex h-10 w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm dark:border-slate-800"
                                >
                                    <option value="DRAFT">Rascunho</option>
                                    <option value="SCHEDULED">Agendado</option>
                                    <option value="PUBLISHED">Publicado</option>
                                </select>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <Link href="/organic">
                                    <Button variant="ghost" type="button">
                                        Cancelar
                                    </Button>
                                </Link>
                                <Button type="submit" variant="primary" size="lg" disabled={loading}>
                                    {loading ? "Salvando..." : "Salvar Conteúdo"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
