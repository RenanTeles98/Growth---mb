import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CompanyStepProps {
    onNext: (data: any) => void;
    onBack: () => void;
    initialData: any;
}

export function CompanyStep({ onNext, onBack, initialData }: CompanyStepProps) {
    const [formData, setFormData] = useState({
        companyName: initialData.companyName || "",
        website: initialData.website || "",
        city: initialData.city || "",
        salesModel: initialData.salesModel || "",
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onNext(formData);
    };

    const isFormValid = true; // formData.companyName && formData.city && formData.salesModel;

    return (
        <Card className="max-w-xl mx-auto">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl">Raio-X da Empresa</CardTitle>
                <p className="text-slate-500">Esses dados são usados para preencher automaticamente contratos e diagnósticos.</p>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Nome da Empresa (Razão Social ou Fantasia)</label>
                        <Input
                            placeholder="Nome oficial"
                            value={formData.companyName}
                            onChange={(e) => handleChange("companyName", e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Site Oficial (Opcional)</label>
                        <Input
                            placeholder="https://suaempresa.com.br"
                            value={formData.website}
                            onChange={(e) => handleChange("website", e.target.value)}
                            type="url"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Cidade / Região</label>
                            <Input
                                placeholder="Ex: São Paulo, SP"
                                value={formData.city}
                                onChange={(e) => handleChange("city", e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Modelo de Venda</label>
                            <select
                                className="w-full flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                value={formData.salesModel}
                                onChange={(e) => handleChange("salesModel", e.target.value)}
                            >
                                <option value="" disabled>Selecione...</option>
                                <option value="presencial">Presencial (Loja física)</option>
                                <option value="online">Online (E-commerce/Digital)</option>
                                <option value="hibrido">Híbrido (Ambos)</option>
                            </select>
                        </div>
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
