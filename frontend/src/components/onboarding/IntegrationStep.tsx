import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowLeft, ArrowRight, CheckCircle, Globe, Smartphone, AlertTriangle } from "lucide-react";

interface IntegrationStepProps {
    onNext: (data: any) => void;
    onBack: () => void;
    initialData: any;
}

export function IntegrationStep({ onNext, onBack, initialData }: IntegrationStepProps) {
    const [connected, setConnected] = useState<{
        website: boolean;
        instagram: boolean;
    }>({
        website: initialData.integrations?.website || false,
        instagram: initialData.integrations?.instagram || false,
    });

    const [loading, setLoading] = useState("");

    const handleConnect = (type: 'website' | 'instagram') => {
        setLoading(type);
        // Simulate connection delay
        setTimeout(() => {
            setConnected(prev => ({ ...prev, [type]: true }));
            setLoading("");
        }, 1500);
    };

    const hasAtLeastOne = connected.website || connected.instagram;

    return (
        <Card className="max-w-xl mx-auto">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl">Conectar Fontes de Dados</CardTitle>
                <p className="text-slate-500">Precisamos de dados para gerar inteligência de Growth.</p>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg p-4 flex gap-3 text-sm text-amber-800 dark:text-amber-200">
                    <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                    <p>Você precisa conectar pelo menos uma fonte de dados para prosseguir.</p>
                </div>

                <div className="space-y-4">
                    {/* Website Integration */}
                    <div className={`border rounded-lg p-4 transition-all ${connected.website ? 'border-green-500 bg-green-50 dark:bg-green-950/20' : 'border-slate-200 dark:border-slate-700'}`}>
                        <div className="flex items-start justify-between">
                            <div className="flex gap-3">
                                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded">
                                    <Globe className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 dark:text-white">Site / Landing Page</h3>
                                    <p className="text-sm text-slate-500">Instale nosso script de tracking</p>
                                </div>
                            </div>
                            {connected.website ? (
                                <div className="flex items-center gap-2 text-green-600 bg-green-100 dark:bg-green-900/40 px-3 py-1 rounded-full text-xs font-medium">
                                    <CheckCircle className="w-4 h-4" />
                                    Conectado
                                </div>
                            ) : (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleConnect('website')}
                                    disabled={!!loading}
                                >
                                    {loading === 'website' ? 'Conectando...' : 'Conectar Site'}
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Instagram Integration */}
                    <div className={`border rounded-lg p-4 transition-all ${connected.instagram ? 'border-green-500 bg-green-50 dark:bg-green-950/20' : 'border-slate-200 dark:border-slate-700'}`}>
                        <div className="flex items-start justify-between">
                            <div className="flex gap-3">
                                <div className="p-2 bg-pink-100 dark:bg-pink-900/30 rounded">
                                    <Smartphone className="w-6 h-6 text-pink-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900 dark:text-white">Instagram Business</h3>
                                    <p className="text-sm text-slate-500">Conecte para analisar engajamento</p>
                                </div>
                            </div>
                            {connected.instagram ? (
                                <div className="flex items-center gap-2 text-green-600 bg-green-100 dark:bg-green-900/40 px-3 py-1 rounded-full text-xs font-medium">
                                    <CheckCircle className="w-4 h-4" />
                                    Conectado
                                </div>
                            ) : (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleConnect('instagram')}
                                    disabled={!!loading}
                                >
                                    {loading === 'instagram' ? 'Conectando...' : 'Conectar Instagram'}
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 pt-4">
                    <Button type="button" variant="outline" onClick={onBack} className="w-1/3">
                        <ArrowLeft className="mr-2 w-4 h-4" />
                        Voltar
                    </Button>
                    <Button
                        type="button"
                        className="w-2/3"
                        disabled={false} // !hasAtLeastOne
                        onClick={() => onNext({ integrations: connected })}
                    >
                        Validar e Continuar
                        <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    <Button type="button" variant="ghost" onClick={() => onNext({ integrations: connected })} className="ml-2">
                        Pular
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
