import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-dm-sans",
});

export const metadata: Metadata = {
    title: "Growfy - Growth Platform",
    description: "Plataforma científica de growth marketing",
};

import { ProjectProvider } from "@/contexts/ProjectContext";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR">
            <body className={`${dmSans.variable} font-sans antialiased`}>
                <ProjectProvider>
                    {children}
                </ProjectProvider>
            </body>
        </html>
    );
}
