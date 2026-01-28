import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ArrowRight } from "lucide-react";

interface ProjectStepProps {
    onNext: (data: any) => void;
    initialData: any;
}

export function ProjectStep({ onNext, initialData }: ProjectStepProps) {
    const [name, setName] = useState(initialData.name || "");
    const [businessType, setBusinessType] = useState(initialData.businessType || "");
    const [segment, setSegment] = useState(initialData.segment || "");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Just pass data forward - NO backend call here
        onNext({
            name: name || "Novo Projeto",
            businessType: businessType || "other",
            segment: segment || "other"
        });
    };

    return (
        <Card className="max-w-xl mx-auto">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl">Vamos definir a identidade do Projeto</CardTitle>
                <p className="text-slate-500">O primeiro passo é dar um nome e categoria para sua iniciativa de crescimento.</p>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Nome do Projeto</label>
                        <Input
                            placeholder="Ex: Padaria do Antônio"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="text-lg py-6"
                        />
                        <p className="text-xs text-slate-500">Geralmente é o nome da sua empresa ou negócio.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Tipo de Negócio</label>
                            <select
                                className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={businessType}
                                onChange={(e) => setBusinessType(e.target.value)}
                            >
                                <option value="" disabled>Selecione...</option>
                                <option value="local">Comércio Local</option>
                                <option value="ecommerce">E-commerce</option>
                                <option value="services">Prestação de Serviços</option>
                                <option value="b2b">B2B (Venda para empresas)</option>
                                <option value="infoproduct">Infoproduto / Digital</option>
                                <option value="other">Outro</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Segmento</label>
                            <select
                                className="w-full flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                value={segment}
                                onChange={(e) => setSegment(e.target.value)}
                            >
                                <option value="" disabled>Selecione...</option>
                                <option value="food">Alimentação / Gastronomia</option>
                                <option value="health">Saúde e Bem-estar</option>
                                <option value="education">Educação</option>
                                <option value="retail">Varejo / Moda</option>
                                <option value="technology">Tecnologia</option>
                                <option value="marketing">Marketing / Agência</option>
                                <option value="real_estate">Imobiliário</option>
                                <option value="other">Outro</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button
                            type="submit"
                            className="w-full text-lg py-6"
                        >
                            Continuar
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
