
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface FunnelStepProps {
    onNext: (data: any) => void;
    onBack: () => void;
    initialData?: any;
}

export function FunnelStep({ onNext, onBack, initialData }: FunnelStepProps) {
    const [acquisitionChannels, setAcquisitionChannels] = useState<string[]>([]);
    const [engagementChannels, setEngagementChannels] = useState<string[]>([]);
    const [conversionChannels, setConversionChannels] = useState<string[]>([]);
    const [customAcquisition, setCustomAcquisition] = useState("");
    const [customEngagement, setCustomEngagement] = useState("");
    const [customConversion, setCustomConversion] = useState("");

    useEffect(() => {
        if (initialData) {
            if (initialData.acquisitionChannels) setAcquisitionChannels(initialData.acquisitionChannels);
            if (initialData.engagementChannels) setEngagementChannels(initialData.engagementChannels);
            if (initialData.conversionChannels) setConversionChannels(initialData.conversionChannels);
        }
    }, [initialData]);

    const toggleSelection = (
        item: string,
        list: string[],
        setList: React.Dispatch<React.SetStateAction<string[]>>
    ) => {
        if (list.includes(item)) {
            setList(list.filter((i) => i !== item));
        } else {
            setList([...list, item]);
        }
    };

    const handleCustomAdd = (
        value: string,
        setValue: React.Dispatch<React.SetStateAction<string>>,
        list: string[],
        setList: React.Dispatch<React.SetStateAction<string[]>>
    ) => {
        if (value.trim()) {
            setList([...list, value.trim()]);
            setValue("");
        }
    };

    const isFormValid = acquisitionChannels.length > 0 && engagementChannels.length > 0 && conversionChannels.length > 0;

    const handleSubmit = () => {
        if (isFormValid) {
            onNext({
                acquisitionChannels,
                engagementChannels,
                conversionChannels,
            });
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    Entendendo o funil do seu negócio
                </h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
                    Para ajudar seu negócio a crescer, precisamos entender como as pessoas chegam até você,
                    onde elas interagem com sua empresa e como acontece a conversão.
                    Essas informações vão guiar toda a estratégia de Growth.
                </p>
            </div>

            <div className="space-y-8">
                {/* BLOCO 1 - AQUISIÇÃO */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                        📢 1. Canais de Aquisição
                    </h3>
                    <p className="text-sm text-slate-500 mb-4">
                        Quais são os seus principais canais de aquisição hoje? (Por onde as pessoas te conhecem)
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                            "Parceria com Influenciadores",
                            "Indicação",
                            "Redes Sociais (Instagram / Facebook)",
                            "WhatsApp",
                            "Meta Ads (Facebook/Instagram Ads)",
                            "Google Ads",
                            "SEO (Google)"
                        ].map(option => (
                            <label key={option}
                                className={`
                            flex items-center p-3 rounded-lg border cursor-pointer transition-all
                            ${acquisitionChannels.includes(option)
                                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-300'
                                    }
                        `}
                            >
                                <input
                                    type="checkbox"
                                    className="mr-3 h-5 w-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                                    checked={acquisitionChannels.includes(option)}
                                    onChange={() => toggleSelection(option, acquisitionChannels, setAcquisitionChannels)}
                                />
                                <span className="text-sm font-medium">{option}</span>
                            </label>
                        ))}
                    </div>
                    {/* Custom Input */}
                    <div className="mt-3 flex gap-2">
                        <input
                            type="text"
                            placeholder="Outro canal (digite e enter)"
                            className="flex-1 px-3 py-2 border rounded-md text-sm bg-white dark:bg-slate-900"
                            value={customAcquisition}
                            onChange={(e) => setCustomAcquisition(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleCustomAdd(customAcquisition, setCustomAcquisition, acquisitionChannels, setAcquisitionChannels);
                                }
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => handleCustomAdd(customAcquisition, setCustomAcquisition, acquisitionChannels, setAcquisitionChannels)}
                            className="px-3 py-2 bg-slate-200 dark:bg-slate-700 rounded-md text-sm font-medium hover:bg-slate-300"
                        >
                            Adicionar
                        </button>
                    </div>
                    {/* Show custom tags */}
                    <div className="flex flex-wrap gap-2 mt-2">
                        {acquisitionChannels.filter(c => ![
                            "Parceria com Influenciadores", "Indicação", "Redes Sociais (Instagram / Facebook)",
                            "WhatsApp", "Meta Ads (Facebook/Instagram Ads)", "Google Ads", "SEO (Google)"
                        ].includes(c)).map(custom => (
                            <span key={custom} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {custom}
                                <button onClick={() => toggleSelection(custom, acquisitionChannels, setAcquisitionChannels)} className="ml-1 text-blue-600 hover:text-blue-800">×</button>
                            </span>
                        ))}
                    </div>
                </div>

                {/* BLOCO 2 - ENGAJAMENTO */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                        🤝 2. Canais de Engajamento
                    </h3>
                    <p className="text-sm text-slate-500 mb-4">
                        Onde as pessoas normalmente interagem com o seu negócio antes de comprar?
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                            "Site institucional",
                            "Página de vendas / Landing page",
                            "WhatsApp",
                            "Negócio local (loja física)",
                            "Instagram (perfil/direct)"
                        ].map(option => (
                            <label key={option}
                                className={`
                            flex items-center p-3 rounded-lg border cursor-pointer transition-all
                            ${engagementChannels.includes(option)
                                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-purple-300'
                                    }
                        `}
                            >
                                <input
                                    type="checkbox"
                                    className="mr-3 h-5 w-5 text-purple-600 rounded border-slate-300 focus:ring-purple-500"
                                    checked={engagementChannels.includes(option)}
                                    onChange={() => toggleSelection(option, engagementChannels, setEngagementChannels)}
                                />
                                <span className="text-sm font-medium">{option}</span>
                            </label>
                        ))}
                    </div>
                    {/* Custom Input */}
                    <div className="mt-3 flex gap-2">
                        <input
                            type="text"
                            placeholder="Outro canal (digite e enter)"
                            className="flex-1 px-3 py-2 border rounded-md text-sm bg-white dark:bg-slate-900"
                            value={customEngagement}
                            onChange={(e) => setCustomEngagement(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleCustomAdd(customEngagement, setCustomEngagement, engagementChannels, setEngagementChannels);
                                }
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => handleCustomAdd(customEngagement, setCustomEngagement, engagementChannels, setEngagementChannels)}
                            className="px-3 py-2 bg-slate-200 dark:bg-slate-700 rounded-md text-sm font-medium hover:bg-slate-300"
                        >
                            Adicionar
                        </button>
                    </div>
                    {/* Show custom tags */}
                    <div className="flex flex-wrap gap-2 mt-2">
                        {engagementChannels.filter(c => ![
                            "Site institucional", "Página de vendas / Landing page", "WhatsApp",
                            "Negócio local (loja física)", "Instagram (perfil/direct)"
                        ].includes(c)).map(custom => (
                            <span key={custom} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                {custom}
                                <button onClick={() => toggleSelection(custom, engagementChannels, setEngagementChannels)} className="ml-1 text-purple-600 hover:text-purple-800">×</button>
                            </span>
                        ))}
                    </div>
                </div>

                {/* BLOCO 3 - CONVERSÃO */}
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                        💰 3. Canais de Conversão
                    </h3>
                    <p className="text-sm text-slate-500 mb-4">
                        Como a conversão acontece hoje no seu negócio? (Momento do pagamento/fechamento)
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                            "Gateway de pagamento (Stripe, MP, etc.)",
                            "Pix",
                            "Boleto",
                            "Pagamento presencial",
                            "Assinatura recorrente"
                        ].map(option => (
                            <label key={option}
                                className={`
                            flex items-center p-3 rounded-lg border cursor-pointer transition-all
                            ${conversionChannels.includes(option)
                                        ? 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-green-300'
                                    }
                        `}
                            >
                                <input
                                    type="checkbox"
                                    className="mr-3 h-5 w-5 text-green-600 rounded border-slate-300 focus:ring-green-500"
                                    checked={conversionChannels.includes(option)}
                                    onChange={() => toggleSelection(option, conversionChannels, setConversionChannels)}
                                />
                                <span className="text-sm font-medium">{option}</span>
                            </label>
                        ))}
                    </div>
                    {/* Custom Input */}
                    <div className="mt-3 flex gap-2">
                        <input
                            type="text"
                            placeholder="Outro método (digite e enter)"
                            className="flex-1 px-3 py-2 border rounded-md text-sm bg-white dark:bg-slate-900"
                            value={customConversion}
                            onChange={(e) => setCustomConversion(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleCustomAdd(customConversion, setCustomConversion, conversionChannels, setConversionChannels);
                                }
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => handleCustomAdd(customConversion, setCustomConversion, conversionChannels, setConversionChannels)}
                            className="px-3 py-2 bg-slate-200 dark:bg-slate-700 rounded-md text-sm font-medium hover:bg-slate-300"
                        >
                            Adicionar
                        </button>
                    </div>
                    {/* Show custom tags */}
                    <div className="flex flex-wrap gap-2 mt-2">
                        {conversionChannels.filter(c => ![
                            "Gateway de pagamento (Stripe, MP, etc.)", "Pix", "Boleto",
                            "Pagamento presencial", "Assinatura recorrente"
                        ].includes(c)).map(custom => (
                            <span key={custom} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                {custom}
                                <button onClick={() => toggleSelection(custom, conversionChannels, setConversionChannels)} className="ml-1 text-green-600 hover:text-green-800">×</button>
                            </span>
                        ))}
                    </div>
                </div>

            </div>

            <div className="flex gap-4 pt-4">
                <Button
                    variant="outline"
                    onClick={onBack}
                    className="flex-1"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Voltar
                </Button>
                <Button
                    onClick={handleSubmit}
                    className="flex-[2] bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                    disabled={!isFormValid}
                >
                    Salvar Funnel & Continuar
                    <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
            </div>
        </div>
    );
}
