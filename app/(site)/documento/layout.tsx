import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Carga de documentos",
    description: "Portal de carga de documentos",
};

export default function DocumentoLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <>{children}</>;
}