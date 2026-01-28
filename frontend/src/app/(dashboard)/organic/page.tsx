"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/Calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { fetchAPI } from "@/lib/api";

export default function OrganicPage() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [contents, setContents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadContents();
    }, [currentDate]);

    const loadContents = async () => {
        try {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            const startDate = new Date(year, month, 1).toISOString().split('T')[0];
            const endDate = new Date(year, month + 1, 0).toISOString().split('T')[0];

            const data = await fetchAPI(`/organic/content?start=${startDate}&end=${endDate}`);
            setContents(data);
        } catch (error) {
            console.error("Erro ao carregar conteúdos:", error);
        } finally {
            setLoading(false);
        }
    };

    const previousMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const monthNames = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    return (
        <div className="flex min-h-screen flex-col p-8 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Calendário de Conteúdo</h1>
                    <p className="text-muted-foreground mt-2 text-slate-500">
                        Planeje e gerencie suas publicações em redes sociais
                    </p>
                </div>
                <Link href="/organic/new">
                    <Button variant="primary" size="lg">
                        + Novo Conteúdo
                    </Button>
                </Link>
            </div>

            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={previousMonth}>
                        ← Anterior
                    </Button>
                    <h2 className="text-xl font-semibold">
                        {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </h2>
                    <Button variant="ghost" onClick={nextMonth}>
                        Próximo →
                    </Button>
                </div>
                <div className="text-sm text-slate-500">
                    {contents.length} conteúdo(s) agendado(s)
                </div>
            </div>

            {loading ? (
                <Card>
                    <CardContent className="p-8 text-center">
                        <p className="text-slate-500">Carregando calendário...</p>
                    </CardContent>
                </Card>
            ) : (
                <Calendar
                    currentDate={currentDate}
                    contents={contents}
                    onDateClick={(date) => console.log("Clicked:", date)}
                />
            )}

            <div className="mt-8 grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Total este mês</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{contents.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Publicados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {contents.filter((c: any) => c.status === 'PUBLISHED').length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium text-slate-500">Agendados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {contents.filter((c: any) => c.status === 'SCHEDULED').length}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
