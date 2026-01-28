"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
    User,
    Settings,
    Shield,
    Users,
    Activity,
    Bell,
    Globe,
    LogOut,
    ChevronDown
} from "lucide-react";

export default function ProfileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const menuRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    useEffect(() => {
        // Get user info from localStorage
        const user = localStorage.getItem("user");
        if (user) {
            try {
                const userData = JSON.parse(user);
                setUserName(userData.name || "Usuário");
                setUserEmail(userData.email || "");
            } catch (error) {
                console.error("Error parsing user data:", error);
            }
        }

        // Close menu when clicking outside
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("user");
        router.push("/auth/login");
    };

    const menuItems = [
        { icon: User, label: "Informações da Conta", href: "/profile" },
        { icon: Shield, label: "Segurança", href: "/profile/security" },
        { icon: Users, label: "Compartilhamento de conta", href: "/profile/sharing" },
        { icon: Activity, label: "Atividades da Conta", href: "/profile/activity" },
        { icon: Bell, label: "Permissões de notificações", href: "/profile/notifications" },
        { icon: Globe, label: "Idioma (Português)", href: "/profile/language" },
    ];

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                        {userName.charAt(0).toUpperCase() || "U"}
                    </span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-800 rounded-lg shadow-xl border dark:border-slate-700 z-50 overflow-hidden">
                    {/* User Info Header */}
                    <div className="p-4 border-b dark:border-slate-700">
                        <p className="font-semibold text-slate-900 dark:text-white">
                            {userName}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                            {userEmail}
                        </p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={item.label}
                                    onClick={() => {
                                        router.push(item.href);
                                        setIsOpen(false);
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-left"
                                >
                                    <Icon className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                                    <span className="text-sm text-slate-700 dark:text-slate-300">
                                        {item.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Logout Button */}
                    <div className="border-t dark:border-slate-700 p-2">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-lg transition-colors font-medium"
                        >
                            <LogOut className="w-4 h-4" />
                            Sair
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
