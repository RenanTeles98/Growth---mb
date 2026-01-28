"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { fetchAPI } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LearningPage() {
    const router = useRouter();
    const [learnings, setLearnings] = useState([]);
    const [filteredLearnings, setFilteredLearnings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [filters, setFilters] = useState({
        result: "",
        channel: "",
    });

    useEffect(() => {
        loadLearnings();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [searchQuery, filters, learnings]);

    const loadLearnings = async () => {
        try {
            const data = await fetchAPI("/learning");
            setLearnings(data);
            setFilteredLearnings(data);
        } catch (error) {
            console.error("Erro ao carregar aprendizados:", error);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = [...learnings];

        // Search filter
        if (searchQuery) {
            filtered = filtered.filter((learning: any) =>
                learning.keyLearning.toLowerCase().includes(searchQuery.toLowerCase()) ||
                learning.whatToRepeat.toLowerCase().includes(searchQuery.toLowerCase()) ||
                learning.whatToAvoid.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Result filter
        if (filters.result) {
            filtered = filtered.filter((learning: any) => learning.result === filters.result);
        }

        // Channel filter
        if (filters.channel) {
            filtered = filtered.filter((learning: any) =>
                learning.hypothesis?.channel === filters.channel
            );
        }

        setFilteredLearnings(filtered);
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilters({ ...filters, [e.target.id]: e.target.value });
    };

    const clearFilters = () => {
        setSearchQuery("");
        setFilters({ result: "", channel: "" });
    };

    const getResultBadge = (result: string) => {
        const badges = {
            VALIDATED: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
            INVALIDATED: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
            INCONCLUSIVE: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
        };
        return badges[result as keyof typeof badges] || "bg-slate-100 text-slate-800";
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Base de Conhecimento</h1>
                    <p className="text-slate-500 mt-1">
                        Aprendizados documentados de experimentos
                    </p>
                </div>
                <Button variant="outline" onClick={() => window.print()}>
                    📊 Exportar Relatório
                </Button>
            </div>

            {/* Search and Filters */}
            <Card className="mb-6">
                <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2">
                            <Input
                                id="search"
                                label="Buscar"
                                value={searchQuery}
                                onChange={handleSearch}
                                placeholder="Buscar por aprendizado, ação, ou insight..."
                            />
                        </div>
                        <Select
                            id="result"
                            label="Resultado"
                            value={filters.result}
                            onChange={handleFilterChange}
                        >
                            <option value="">Todos os resultados</option>
                            <option value="VALIDATED">Validado</option>
                            <option value="INVALIDATED">Invalidado</option>
                            <option value="INCONCLUSIVE">Inconclusivo</option>
                        </Select>
                        <Select
                            id="channel"
                            label="Canal"
                            value={filters.channel}
                            onChange={handleFilterChange}
                        >
                            <option value="">Todos os canais</option>
                            <option value="INSTAGRAM">Instagram</option>
                            <option value="FACEBOOK">Facebook</option>
                            <option value="META_ADS">Meta Ads</option>
                            <option value="GOOGLE_ADS">Google Ads</option>
                            <option value="EMAIL">Email</option>
                            <option value="WEBSITE">Website</option>
                        </Select>
                    </div>
                    {(searchQuery || filters.result || filters.channel) && (
                        <div className="mt-4">
                            <Button variant="outline" size="sm" onClick={clearFilters}>
                                Limpar Filtros
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Total de Aprendizados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{learnings.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Validados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {learnings.filter((l: any) => l.result === "VALIDATED").length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Invalidados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            {learnings.filter((l: any) => l.result === "INVALIDATED").length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Inconclusivos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">
                            {learnings.filter((l: any) => l.result === "INCONCLUSIVE").length}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Learnings List */}
            <Card>
                <CardHeader>
                    <CardTitle>
                        Aprendizados ({filteredLearnings.length})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-8 text-slate-500">Carregando...</div>
                    ) : filteredLearnings.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🧠</div>
                            <h3 className="text-lg font-semibold mb-2">
                                {learnings.length === 0
                                    ? "Nenhum aprendizado documentado"
                                    : "Nenhum resultado encontrado"}
                            </h3>
                            <p className="text-slate-500 mb-6">
                                {learnings.length === 0
                                    ? "Complete experimentos e documente aprendizados"
                                    : "Tente ajustar os filtros de busca"}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredLearnings.map((learning: any) => (
                                <div
                                    key={learning.id}
                                    className="border rounded-lg p-6 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                                    onClick={() => router.push(`/learning/${learning.id}`)}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex gap-2">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium ${getResultBadge(
                                                    learning.result
                                                )}`}
                                            >
                                                {learning.result === "VALIDATED"
                                                    ? "✓ Validado"
                                                    : learning.result === "INVALIDATED"
                                                        ? "✗ Invalidado"
                                                        : "? Inconclusivo"}
                                            </span>
                                            {learning.hypothesis?.channel && (
                                                <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                                    {learning.hypothesis.channel}
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-sm text-slate-500">
                                            {new Date(learning.createdAt).toLocaleDateString("pt-BR")}
                                        </span>
                                    </div>

                                    <h3 className="font-semibold text-lg mb-2">{learning.keyLearning}</h3>

                                    <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                                        <div>
                                            <p className="text-slate-500 font-medium mb-1">✓ O que repetir:</p>
                                            <p className="text-slate-700 dark:text-slate-300">
                                                {learning.whatToRepeat.substring(0, 100)}
                                                {learning.whatToRepeat.length > 100 && "..."}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-500 font-medium mb-1">✗ O que evitar:</p>
                                            <p className="text-slate-700 dark:text-slate-300">
                                                {learning.whatToAvoid.substring(0, 100)}
                                                {learning.whatToAvoid.length > 100 && "..."}
                                            </p>
                                        </div>
                                    </div>

                                    {learning.hypothesis && (
                                        <div className="mt-4 pt-4 border-t text-sm text-slate-500">
                                            Métrica: {learning.hypothesis.primaryMetric}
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
