"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { fetchAPI } from "@/lib/api";
import QRCode from "qrcode";

export default function LinkTrackerPage() {
    const [links, setLinks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        originalUrl: "",
        campaignName: "",
        channel: "INSTAGRAM",
        utmSource: "",
        utmMedium: "",
        utmCampaign: "",
    });

    useEffect(() => {
        loadLinks();
    }, []);

    const loadLinks = async () => {
        try {
            const data = await fetchAPI("/tools/links");
            setLinks(data);
        } catch (error) {
            console.error("Erro ao carregar links:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await fetchAPI("/tools/links", {
                method: "POST",
                body: JSON.stringify(form),
            });
            setShowForm(false);
            setForm({
                originalUrl: "",
                campaignName: "",
                channel: "INSTAGRAM",
                utmSource: "",
                utmMedium: "",
                utmCampaign: "",
            });
            loadLinks();
        } catch (error) {
            console.error("Erro ao criar link:", error);
            alert("Erro ao criar link");
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        alert("Link copiado!");
    };

    const downloadQR = async (shortCode: string) => {
        const baseUrl = window.location.origin;
        const url = `${baseUrl}/l/${shortCode}`;
        const qrDataUrl = await QRCode.toDataURL(url, { width: 400 });

        const link = document.createElement("a");
        link.href = qrDataUrl;
        link.download = `qr-${shortCode}.png`;
        link.click();
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold">Link Tracker</h1>
                    <p className="text-slate-500 mt-1">
                        Crie links rastreáveis para suas campanhas
                    </p>
                </div>
                <Button variant="primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Cancelar" : "+ Novo Link"}
                </Button>
            </div>

            {showForm && (
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle>Criar Link Rastreável</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                id="originalUrl"
                                label="URL Original *"
                                value={form.originalUrl}
                                onChange={(e) => setForm({ ...form, originalUrl: e.target.value })}
                                required
                                placeholder="https://seusite.com/pagina"
                            />
                            <Input
                                id="campaignName"
                                label="Nome da Campanha *"
                                value={form.campaignName}
                                onChange={(e) => setForm({ ...form, campaignName: e.target.value })}
                                required
                                placeholder="Ex: Black Friday 2024"
                            />
                            <Select
                                id="channel"
                                label="Canal"
                                value={form.channel}
                                onChange={(e) => setForm({ ...form, channel: e.target.value })}
                            >
                                <option value="INSTAGRAM">Instagram</option>
                                <option value="EMAIL">Email</option>
                                <option value="QR_CODE">QR Code</option>
                                <option value="WHATSAPP">WhatsApp</option>
                                <option value="FACEBOOK">Facebook</option>
                                <option value="LINKEDIN">LinkedIn</option>
                            </Select>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Input
                                    id="utmSource"
                                    label="UTM Source"
                                    value={form.utmSource}
                                    onChange={(e) => setForm({ ...form, utmSource: e.target.value })}
                                    placeholder="instagram"
                                />
                                <Input
                                    id="utmMedium"
                                    label="UTM Medium"
                                    value={form.utmMedium}
                                    onChange={(e) => setForm({ ...form, utmMedium: e.target.value })}
                                    placeholder="social"
                                />
                                <Input
                                    id="utmCampaign"
                                    label="UTM Campaign"
                                    value={form.utmCampaign}
                                    onChange={(e) => setForm({ ...form, utmCampaign: e.target.value })}
                                    placeholder="blackfriday"
                                />
                            </div>
                            <Button type="submit" variant="primary">
                                Criar Link
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            )}

            {loading ? (
                <div className="text-center py-12">Carregando...</div>
            ) : links.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center">
                        <div className="text-6xl mb-4">🔗</div>
                        <h3 className="text-lg font-semibold mb-2">Nenhum link criado</h3>
                        <p className="text-slate-500">
                            Crie seu primeiro link rastreável
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {links.map((link) => (
                        <Card key={link.id}>
                            <CardContent className="pt-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-1">{link.campaignName}</h3>
                                        <p className="text-sm text-slate-500 mb-2">{link.channel}</p>
                                        <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded font-mono text-sm break-all">
                                            {window.location.origin}/l/{link.shortCode}
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                                        <p className="text-2xl font-bold text-blue-600">{link.clicks}</p>
                                        <p className="text-xs text-slate-500">Cliques</p>
                                    </div>
                                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded">
                                        <p className="text-2xl font-bold text-green-600">{link.uniqueClicks}</p>
                                        <p className="text-xs text-slate-500">Únicos</p>
                                    </div>
                                    <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded">
                                        <p className="text-2xl font-bold text-purple-600">
                                            {link.clicks > 0 ? ((link.uniqueClicks / link.clicks) * 100).toFixed(0) : 0}%
                                        </p>
                                        <p className="text-xs text-slate-500">Taxa Única</p>
                                    </div>
                                    <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded">
                                        <p className="text-sm font-bold text-orange-600">
                                            {new Date(link.createdAt).toLocaleDateString("pt-BR")}
                                        </p>
                                        <p className="text-xs text-slate-500">Criado em</p>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => copyToClipboard(`${window.location.origin}/l/${link.shortCode}`)}
                                    >
                                        📋 Copiar Link
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => downloadQR(link.shortCode)}
                                    >
                                        📱 Baixar QR Code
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
