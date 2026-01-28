import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowRight, Rocket } from "lucide-react";

interface WelcomeStepProps {
    onNext: () => void;
    currentUserName: string;
}

export function WelcomeStep({ onNext, currentUserName }: WelcomeStepProps) {
    return (
        <Card className="text-center p-6">
            <CardHeader>
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 mx-auto rounded-full flex items-center justify-center mb-4">
                    <Rocket className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-3xl font-bold mb-2">Bem-vindo ao Growfy!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="prose dark:prose-invert mx-auto max-w-lg">
                    <p className="text-xl text-slate-600 dark:text-slate-300">
                        Olá, <span className="font-semibold text-blue-600">{currentUserName}</span>! Estamos muito felizes em ter você aqui.
                    </p>
                    <p className="text-slate-600 dark:text-slate-400">
                        Antes de começarmos, precisamos entender um pouco sobre o seu negócio e conectar suas fontes de dados.
                        Isso permitirá que nossa plataforma gere diagnósticos e experimentos personalizados para acelerar seu crescimento.
                    </p>
                </div>

                <div className="flex justify-center pt-4">
                    <Button
                        onClick={onNext}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
                    >
                        Começar Configuração
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
