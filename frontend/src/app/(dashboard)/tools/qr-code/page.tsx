"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import QRCode from "qrcode";

export default function QRCodePage() {
    const [url, setUrl] = useState("");
    const [qrCode, setQrCode] = useState("");

    const generateQR = async () => {
        if (!url) return;

        try {
            const qr = await QRCode.toDataURL(url, {
                width: 400,
                margin: 2,
                color: {
                    dark: "#000000",
                    light: "#FFFFFF",
                },
            });
            setQrCode(qr);
        } catch (error) {
            console.error("Erro ao gerar QR Code:", error);
        }
    };

    const downloadQR = () => {
        const link = document.createElement("a");
        link.href = qrCode;
        link.download = "qrcode.png";
        link.click();
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="mb-6">
                <h1 className="text-3xl font-bold">Gerador de QR Code</h1>
                <p className="text-slate-500 mt-1">
                    Crie QR codes para suas campanhas offline
                </p>
            </div>

            <Card className="mb-6">
                <CardHeader>
                    <CardTitle>Criar QR Code</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <Input
                            id="url"
                            label="URL ou Texto"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://seusite.com ou texto qualquer"
                        />
                        <Button variant="primary" onClick={generateQR}>
                            Gerar QR Code
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {qrCode && (
                <Card>
                    <CardHeader>
                        <CardTitle>Seu QR Code</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col items-center">
                            <img src={qrCode} alt="QR Code" className="mb-4 border rounded" />
                            <Button variant="primary" onClick={downloadQR}>
                                📥 Baixar QR Code
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Tips */}
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle>💡 Dicas de Uso</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                        <li>• Use links rastreáveis do Link Tracker para medir conversões</li>
                        <li>• Imprima em materiais físicos (flyers, banners, cartões)</li>
                        <li>• Teste sempre antes de imprimir em grande escala</li>
                        <li>• Mantenha o QR Code em tamanho adequado (mínimo 2x2cm)</li>
                        <li>• Use fundo claro e QR escuro para melhor leitura</li>
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
