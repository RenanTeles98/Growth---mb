import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Check, Rocket } from "lucide-react";

interface CompletionStepProps {
    onFinish: () => void;
}

export function CompletionStep({ onFinish }: CompletionStepProps) {
    return (
        <Card className="max-w-xl mx-auto text-center border-green-500/20 bg-green-50/10">
            <CardHeader>
                <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
                    <Check className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-3xl font-bold mb-2">Onboarding Concluído!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="prose dark:prose-invert mx-auto">
                    <p className="text-lg text-slate-600 dark:text-slate-300">
                        Obrigado por completar a configuração. O <span className="font-bold">Growfy</span> já está analisando seus dados.
                    </p>
                    <p className="text-slate-500 dark:text-slate-400">
                        A partir de agora, você terá acesso a diagnósticos de growth, sugestões de experimentos e acompanhamento de métricas em tempo real.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-800 text-left space-y-3">
                    <h4 className="font-semibold text-sm uppercase text-slate-500 tracking-wider">Próximos Passos Recomendados:</h4>
                    <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                            <Rocket className="w-4 h-4 text-blue-500" />
                            Verifique o Diagnóstico Inicial
                        </li>
                        <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                            <Rocket className="w-4 h-4 text-purple-500" />
                            Crie sua primeira hipótese de teste
                        </li>
                    </ul>
                </div>

                <Button
                    onClick={onFinish}
                    className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 py-6 text-lg"
                >
                    Ir para o Dashboard
                </Button>
            </CardContent>
        </Card>
    );
}
