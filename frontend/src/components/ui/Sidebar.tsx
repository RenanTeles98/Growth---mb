"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ProjectSelector } from "@/components/ProjectSelector";
import {
    Home,
    Target,
    Search,
    TrendingUp,
    Lightbulb,
    Calendar,
    DollarSign,
    FlaskConical,
    Brain,
    CheckCircle,
    AlertTriangle,
    Wrench,
    Plug,
    BarChart3,
    ChevronRight,
    ChevronDown
} from "lucide-react";

interface SubMenuItem {
    href: string;
    label: string;
}

interface MenuItem {
    href?: string;
    label: string;
    icon: any;
    subItems?: SubMenuItem[];
}

export function Sidebar() {
    const pathname = usePathname();
    const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

    const menuItems: MenuItem[] = [
        {
            href: "/",
            label: "Página Inicial",
            icon: Home
        },
        {
            href: "/head",
            label: "Head of Growth",
            icon: Target
        },
        {
            label: "Diagnóstico & Funil",
            icon: Search,
            subItems: [
                { href: "/diagnosis", label: "Diagnóstico" },
                { href: "/funnel", label: "Funil AARRR" },
            ]
        },
        {
            label: "Priorização",
            icon: TrendingUp,
            subItems: [
                { href: "/prioritization", label: "Matriz ICE" },
                { href: "/decisions", label: "Decisões" },
            ]
        },
        {
            label: "Tráfego",
            icon: BarChart3,
            subItems: [
                { href: "/organic", label: "Orgânico" },
                { href: "/paid", label: "Pago" },
            ]
        },
        {
            label: "Experimentação",
            icon: FlaskConical,
            subItems: [
                { href: "/lab", label: "Laboratório" },
                { href: "/learning", label: "Aprendizados" },
            ]
        },
        {
            label: "Qualidade & Ferramentas",
            icon: Wrench,
            subItems: [
                { href: "/quality", label: "Controle de Qualidade" },
                { href: "/tools", label: "Ferramentas" },
            ]
        },
        {
            href: "/integrations",
            label: "Integrações",
            icon: Plug
        },
        {
            href: "/insights",
            label: "Insights",
            icon: Lightbulb
        },
    ];

    const toggleMenu = (label: string) => {
        setExpandedMenus(prev =>
            prev.includes(label)
                ? prev.filter(item => item !== label)
                : [...prev, label]
        );
    };

    const isActive = (href: string) => pathname === href;
    const hasActiveSubItem = (subItems?: SubMenuItem[]) => {
        return subItems?.some(item => pathname === item.href);
    };

    return (
        <div className="hidden border-r bg-white dark:bg-slate-950 lg:block w-64 min-h-screen">
            <div className="flex h-14 items-center border-b px-6 lg:h-[60px]">
                <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">G</span>
                    </div>
                    <span className="text-slate-900 dark:text-white">Growfy</span>
                </Link>
            </div>

            <ProjectSelector />

            <nav className="flex-1 px-3 py-4 space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isExpanded = expandedMenus.includes(item.label);
                    const hasSubItems = item.subItems && item.subItems.length > 0;
                    const isItemActive = item.href ? isActive(item.href) : hasActiveSubItem(item.subItems);

                    if (hasSubItems) {
                        return (
                            <div key={item.label}>
                                <button
                                    onClick={() => toggleMenu(item.label)}
                                    className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors
                                        ${isItemActive
                                            ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400'
                                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon className="w-4 h-4" />
                                        <span>{item.label}</span>
                                    </div>
                                    {isExpanded ? (
                                        <ChevronDown className="w-4 h-4" />
                                    ) : (
                                        <ChevronRight className="w-4 h-4" />
                                    )}
                                </button>

                                {isExpanded && (
                                    <div className="ml-7 mt-1 space-y-1">
                                        {item.subItems?.map((subItem) => (
                                            <Link
                                                key={subItem.href}
                                                href={subItem.href}
                                                className={`block px-3 py-2 text-sm rounded-md transition-colors
                                                    ${isActive(subItem.href)
                                                        ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400 font-medium'
                                                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                                                    }`}
                                            >
                                                {subItem.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    }

                    return (
                        <Link
                            key={item.href}
                            href={item.href!}
                            className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors
                                ${isActive(item.href!)
                                    ? 'text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400'
                                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
