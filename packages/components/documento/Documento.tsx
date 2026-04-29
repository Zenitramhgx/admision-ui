"use client";

import { Box, Typography } from "@mui/material";

import { DocumentTable, ProgressBar } from "@/packages/shared/common";
import { type DocumentoRow } from "@/packages/shared/common/types/DocumentTable";

const DOCUMENTOS_MOCK: DocumentoRow[] = [
    {
        id: "1",
        nombre: "Acta de Nacimiento",
        tipo: "acta",
        estado: "validada",
        archivo: "ACTA_JUAN_P.pdf",
    },
    {
        id: "2",
        nombre: "CURP",
        tipo: "curp",
        estado: "validada",
        archivo: "CURP_NUEVA.pdf",
    },
    {
        id: "3",
        nombre: "Certificado de Bachillerato",
        tipo: "certificado",
        estado: "pendiente",
    },
    {
        id: "4",
        nombre: "Comprobante de Domicilio",
        tipo: "domicilio",
        estado: "no_cargado",
    },
    {
        id: "5",
        nombre: "Foto Oficial",
        tipo: "otro",
        estado: "no_cargado",
    },
];

export default function Documento() {
    const completados = DOCUMENTOS_MOCK.filter((d) => d.estado === "validada").length;

    const handleVer = (id: string) => {
        // TODO: abrir visor de archivo
        console.log("ver", id);
    };

    const handleEliminar = (id: string) => {
        // TODO: llamar API para eliminar
        console.log("eliminar", id);
    };

    const handleSubir = (id: string) => {
        // TODO: abrir selector de archivo y subir a API
        console.log("subir", id);
    };

    return (
        <Box sx={{ padding: "2rem" }}>
            {/* Header */}
            <Typography
                variant="h4"
                sx={{
                    fontFamily: "var(--font-madani-bold)",
                    color: "#111827",
                    marginBottom: "0.35rem",
                }}
            >
                Carga de documentos
            </Typography>
            <Typography
                sx={{
                    fontFamily: "var(--font-madani-regular)",
                    fontSize: "0.9rem",
                    color: "#6b7280",
                    marginBottom: "1.75rem",
                }}
            >
                Sube tus archivos oficiales para continuar con tu proceso de admisión.
            </Typography>

            {/* Progreso */}
            <ProgressBar total={DOCUMENTOS_MOCK.length} completados={completados} />

            {/* Tabla */}
            <DocumentTable
                documentos={DOCUMENTOS_MOCK}
                onVer={handleVer}
                onEliminar={handleEliminar}
                onSubir={handleSubir}
            />

            {/* Formatos permitidos */}
            <Box
                sx={{
                    marginTop: "1.5rem",
                    padding: "0.75rem 1.25rem",
                    border: "1px dashed #c7d2fe",
                    borderRadius: "8px",
                    backgroundColor: "#eef2ff",
                    display: "inline-block",
                }}
            >
                <Typography
                    sx={{
                        fontFamily: "var(--font-madani-regular)",
                        fontSize: "0.8rem",
                        color: "#6366f1",
                        fontStyle: "italic",
                    }}
                >
                    Formatos permitidos: PDF, JPG, PNG
                </Typography>
            </Box>
        </Box>
    );
}