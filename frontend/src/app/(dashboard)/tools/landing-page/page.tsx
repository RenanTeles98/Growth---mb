"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { fetchAPI } from "@/lib/api";

export default function LandingPageBuilderPage() {
    const [pages, setPages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        slug: "",
        title: "",
        description: "",
        content: "",
        metaTitle: "",
        metaDescription: "",
    });

    useEffect(() => {
        loadPages();
    }, []);

    const loadPages = async () => {
        try {
            const data = await fetchAPI("/tools/pages");
            setPages(data);
        } catch (error) {
            console.error("Erro ao carregar páginas:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await fetchAPI("/tools/pages", {
                method: "POST",
                body: JSON.stringify(form),
            });
            setShowForm(false);
            setForm({
                slug: "",
                title: "",
                description: "",
                content: "",
                metaTitle: "",
                metaDescription: "",
            });
            loadPages();
        } catch (error) {
            console.error("Erro ao criar página:", error);
            alert("Erro ao criar página");
        }
    };

    const togglePublish = async (id: string) => {
        try {
            await fetchAPI(`/tools/pages/${id}/toggle-publish`, {
                method: "POST",
            });
            loadPages();
        } catch (error) {
            console.error("Erro ao publicar/despublicar:", error);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Criador de Landing Pages</h1>
                    <p className="text-slate-500 mt-1">
                        Crie páginas otimizadas para conversão
                    </p>
                </div>
                <Button variant="primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Cancelar" : "+ Nova Página"}
                </Button>
            </div>

            {showForm && (
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Criar Landing Page</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                id="slug"
                                label="URL (slug) *"
                                value={form.slug}
                                onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}
                                required
                                placeholder="minha-pagina"
                            />
                            <Input
                                id="title"
                                label="Título *"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                required
                                placeholder="Título da Página"
                            />
                            <Textarea
                                id="description"
                                label="Descrição"
                                value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                placeholder="Descrição curta da página..."
                                rows={2}
                            />
                            <Textarea
                                id="content"
                                label="Conteúdo HTML *"
                                value={form.content}
                                onChange={(e) => setForm({ ...form, content: e.target.value })}
                                required
                                placeholder="<h1>Bem-vindo!</h1><p>Seu conteúdo aqui...</p>"
                                rows={10}
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    id="metaTitle"
                                    label="Meta Title (SEO)"
                                    value={form.metaTitle}
                                    onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                                    placeholder="Título para SEO"
                                />
                                <Input
                                    id="metaDescription"
                                    label="Meta Description (SEO)"
                                    value={form.metaDescription}
                                    onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                                    placeholder="Descrição para SEO"
                                />
                            </div>
                            <Button type="submit" variant="primary">
                                Criar Página
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            )}

            {loading ? (
                <div className="text-center py-12">Carregando...</div>
            ) : pages.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center">
                        <div className="text-6xl mb-4">🎨</div>
                        <h3 className="text-lg font-semibold mb-2">Nenhuma página criada</h3>
                        <p className="text-slate-500">
                            Crie sua primeira landing page
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pages.map((page) => (
                        <Card key={page.id}>
                            <CardContent className="pt-6">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="font-semibold text-lg">{page.title}</h3>
                                        <p className="text-sm text-slate-500">/{page.slug}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs ${page.published
                                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                            : "bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200"
                                        }`}>
                                        {page.published ? "Publicada" : "Rascunho"}
                                    </span>
                                </div>

                                {page.description && (
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                        {page.description}
                                    </p>
                                )}

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="text-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                                        <p className="text-xl font-bold text-blue-600">{page.views}</p>
                                        <p className="text-xs text-slate-500">Visualizações</p>
                                    </div>
                                    <div className="text-center p-2 bg-green-50 dark:bg-green-900/20 rounded">
                                        <p className="text-xl font-bold text-green-600">{page.conversions}</p>
                                        <p className="text-xs text-slate-500">Conversões</p>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => window.open(`/p/${page.slug}`, "_blank")}
                                    >
                                        👁️ Visualizar
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => togglePublish(page.id)}
                                    >
                                        {page.published ? "Despublicar" : "Publicar"}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
