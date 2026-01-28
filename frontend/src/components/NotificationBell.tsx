"use client";

import { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import { fetchAPI } from "@/lib/api";

export default function NotificationBell() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        loadNotifications();
        // Poll every 30 seconds
        const interval = setInterval(loadNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    const loadNotifications = async () => {
        try {
            const data = await fetchAPI("/notifications?unreadOnly=true");
            setNotifications(data);
            setUnreadCount(data.length);
        } catch (error) {
            console.error("Error loading notifications:", error);
        }
    };

    const markAsRead = async (id: string) => {
        try {
            await fetchAPI(`/notifications/${id}/read`, { method: "PUT" });
            loadNotifications();
        } catch (error) {
            console.error("Error marking as read:", error);
        }
    };

    const markAllAsRead = async () => {
        try {
            await fetchAPI("/notifications/read-all", { method: "PUT" });
            loadNotifications();
            setShowDropdown(false);
        } catch (error) {
            console.error("Error marking all as read:", error);
        }
    };

    return (
        <div className="relative">
            <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                )}
            </button>

            {showDropdown && (
                <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white dark:bg-slate-800 rounded-lg shadow-lg border z-50 max-h-96 overflow-y-auto">
                    <div className="p-3 border-b flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800">
                        <h3 className="font-semibold text-sm md:text-base">Notificações</h3>
                        {unreadCount > 0 && (
                            <button
                                onClick={markAllAsRead}
                                className="text-xs md:text-sm text-blue-600 hover:underline"
                            >
                                Marcar todas como lidas
                            </button>
                        )}
                    </div>

                    {notifications.length === 0 ? (
                        <div className="p-8 text-center text-slate-500 text-sm">
                            Nenhuma notificação nova
                        </div>
                    ) : (
                        <div>
                            {notifications.map((notif) => (
                                <div
                                    key={notif.id}
                                    className="p-3 border-b hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                                    onClick={() => {
                                        markAsRead(notif.id);
                                        if (notif.link) {
                                            window.location.href = notif.link;
                                        }
                                    }}
                                >
                                    <div className="flex justify-between items-start mb-1">
                                        <p className="font-medium text-sm">{notif.title}</p>
                                        <span className="text-xs text-slate-500">
                                            {new Date(notif.createdAt).toLocaleDateString("pt-BR")}
                                        </span>
                                    </div>
                                    <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
                                        {notif.message}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
