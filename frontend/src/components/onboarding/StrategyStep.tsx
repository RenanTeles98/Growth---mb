import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowLeft, ArrowRight, Target, Users, TrendingUp, DollarSign } from "lucide-react";

interface StrategyStepProps {
    onNext: (data: any) => void;
    onBack: () => void;
    initialData: any;
}

export function StrategyStep({ onNext, onBack, initialData }: StrategyStepProps) {
    const [goalNext3Months, setGoalNext3Months] = useState(initialData.goalNext3Months || "");
    const [mainChannel, setMainChannel] = useState(initialData.mainChannel || "");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onNext({ goalNext3Months, mainChannel });
    };

    const isFormValid = true; // goalNext3Months && mainChannel;

    const goals = [
        { id: "more_customers", label: "Mais Clientes", icon: Users, desc: "Aumentar base de clientes" },
        { id: "more_orders", label: "Mais Pedidos", icon: TrendingUp, desc: "Aumentar volume de vendas" },
        { id: "more_revenue", label: "Mais Faturamento", icon: DollarSign, desc: "Aumentar ticket médio" },
        { id: "retention", label: "Melhorar Retenção", icon: Target, desc: "Fidelizar clientes atuais" },
    ];

    return (
        <Card className="max-w-xl mx-auto">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl">Definição Estratégica</CardTitle>
                <p className="text-slate-500">Qual é o foco do seu negócio agora?</p>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-4">
                        <label className="text-sm font-medium block">Principal objetivo nos próximos 3 meses:</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {goals.map((goal) => {
                                const Icon = goal.icon;
                                const isSelected = goalNext3Months === goal.id;
                                return (
                                    <button
                                        key={goal.id}
                                        type="button"
                                        onClick={() => setGoalNext3Months(goal.id)}
                                        className={`p-4 rounded-lg border-2 text-left transition-all ${isSelected
                                            ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                                            : "border-slate-200 dark:border-slate-700 hover:border-blue-300"
                                            }`}
                                    >
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${isSelected ? "bg-blue-600 text-white" : "bg-slate-100 dark:bg-slate-800"
                                            }`}>
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <p className="font-semibold text-sm">{goal.label}</p>
                                        <p className="text-xs text-slate-500">{goal.desc}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Principal canal de aquisição atual:</label>
                        <select
                            className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={mainChannel}
                            onChange={(e) => setMainChannel(e.target.value)}
                        >
                            <option value="" disabled>Selecione...</option>
                            <option value="instagram">Instagram</option>
                            <option value="whatsapp">WhatsApp</option>
                            <option value="paid">Tráfego Pago (Ads)</option>
                            <option value="referral">Indicação / Boca a boca</option>
                            <option value="seo">Google Orgânico (SEO)</option>
                            <option value="other">Outro</option>
                        </select>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <Button type="button" variant="outline" onClick={onBack} className="w-1/3">
                            <ArrowLeft className="mr-2 w-4 h-4" />
                            Voltar
                        </Button>
                        <Button type="submit" className="w-2/3" disabled={!isFormValid}>
                            Continuar
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                        <Button type="button" variant="ghost" onClick={() => onNext({})} className="ml-2">
                            Pular
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
