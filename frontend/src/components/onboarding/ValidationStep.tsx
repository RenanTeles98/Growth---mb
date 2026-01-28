import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowRight, CheckCircle, Loader2, XCircle } from "lucide-react";

interface ValidationStepProps {
    onNext: () => void;
    onBack: () => void;
}

export function ValidationStep({ onNext, onBack }: ValidationStepProps) {
    const [status, setStatus] = useState<'checking' | 'success' | 'error'>('checking');
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simulate validation process
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setStatus('success');
                    return 100;
                }
                return prev + 2; // Increments to 100 in about 2-3 seconds
            });
        }, 50);

        return () => clearInterval(interval);
    }, []);

    return (
        <Card className="max-w-xl mx-auto text-center">
            <CardHeader>
                <CardTitle className="text-2xl">Validando Configurações</CardTitle>
                <p className="text-slate-500">Estamos verificando a conexão com suas fontes de dados.</p>
            </CardHeader>
            <CardContent className="space-y-8 py-8">
                {status === 'checking' && (
                    <div className="space-y-4">
                        <div className="relative w-32 h-32 mx-auto">
                            <div className="absolute inset-0 border-4 border-slate-100 dark:border-slate-800 rounded-full"></div>
                            <div
                                className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"
                            ></div>
                            <div className="absolute inset-0 flex items-center justify-center font-bold text-xl text-blue-600">
                                {progress}%
                            </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 animate-pulse">
                            Testando pixel de rastreamento...
                        </p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
                        <div className="w-24 h-24 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto text-green-600 dark:text-green-400">
                            <CheckCircle className="w-12 h-12" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Tudo Certo!</h3>
                            <p className="text-slate-600 dark:text-slate-400">
                                Recebemos o primeiro sinal de dados da sua empresa.
                            </p>
                        </div>
                        <Button onClick={onNext} className="w-full bg-green-600 hover:bg-green-700 text-white">
                            Concluir Configuração
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </div>
                )}

                {status === 'error' && (
                    <div className="space-y-6">
                        <div className="w-24 h-24 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto text-red-600 dark:text-red-400">
                            <XCircle className="w-12 h-12" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Falha na Conexão</h3>
                            <p className="text-red-500">
                                Não conseguimos detectar o script no seu site.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <Button variant="outline" onClick={onBack} className="w-full">Voltar e Verificar</Button>
                            <Button onClick={() => setStatus('checking')} className="w-full">Tentar Novamente</Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
