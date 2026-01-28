"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function ToolsPage() {
    const router = useRouter();

    const tools = [
        {
            id: "link-tracker",
            icon: "🔗",
            title: "Link Tracker",
            description: "Crie links personalizados com rastreamento completo de cliques e conversões",
            href: "/tools/link-tracker",
            color: "bg-blue-500",
        },
        {
            id: "qr-code",
            icon: "📱",
            title: "Gerador de QR Code",
            description: "Gere QR codes rastreáveis para suas campanhas offline",
            href: "/tools/qr-code",
            color: "bg-green-500",
        },
        {
            id: "landing-page",
            icon: "🎨",
            title: "Criador de Páginas",
            description: "Crie landing pages otimizadas para conversão em minutos",
            href: "/tools/landing-page",
            color: "bg-purple-500",
        },
    ];

    return (
        <div className="p-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Ferramentas de Marketing</h1>
                <p className="text-slate-500 mt-1">
                    Ferramentas essenciais para o dia a dia do profissional de growth
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {tools.map((tool) => (
                    <Card
                        key={tool.id}
                        className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
                        onClick={() => router.push(tool.href)}
                    >
                        <CardHeader>
                            <div className={`w-16 h-16 rounded-full ${tool.color} flex items-center justify-center text-3xl mb-4`}>
                                {tool.icon}
                            </div>
                            <CardTitle>{tool.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                {tool.description}
                            </p>
                            <Button variant="outline" className="w-full">
                                Acessar →
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Stats */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Suas Ferramentas</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-4 border rounded-lg">
                            <p className="text-3xl font-bold text-blue-600">0</p>
                            <p className="text-sm text-slate-500 mt-1">Links Rastreados</p>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                            <p className="text-3xl font-bold text-green-600">0</p>
                            <p className="text-sm text-slate-500 mt-1">QR Codes Gerados</p>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                            <p className="text-3xl font-bold text-purple-600">0</p>
                            <p className="text-sm text-slate-500 mt-1">Landing Pages</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
