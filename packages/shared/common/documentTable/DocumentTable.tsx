"use client";

import {
    ArticleOutlined,
    BadgeOutlined,
    DeleteOutline,
    HomeOutlined,
    MoreHorizOutlined,
    SchoolOutlined,
    VisibilityOutlined,
} from "@mui/icons-material";
import {
    Box,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
    Button,
} from "@mui/material";

import Badge from "../badge/Badge";

import type { DocumentoRow, DocumentTableProps } from "../types/DocumentTable";

const TIPO_ICON: Record<DocumentoRow["tipo"], React.ReactNode> = {
    acta: <ArticleOutlined sx={{ fontSize: 20, color: "#1d6fde" }} />,
    curp: <BadgeOutlined sx={{ fontSize: 20, color: "#1d6fde" }} />,
    certificado: <SchoolOutlined sx={{ fontSize: 20, color: "#1d6fde" }} />,
    domicilio: <HomeOutlined sx={{ fontSize: 20, color: "#1d6fde" }} />,
    otro: <ArticleOutlined sx={{ fontSize: 20, color: "#1d6fde" }} />,
};

const headerSx = {
    fontFamily: "var(--font-madani-semi-bold)",
    fontSize: "0.7rem",
    color: "#6b7280",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    borderBottom: "1px solid #e5e7eb",
    paddingY: "0.75rem",
};

export default function DocumentTable({
    documentos,
    onVer,
    onEliminar,
    onSubir,
}: DocumentTableProps) {
    return (
        <TableContainer sx={{ border: "1px solid #e5e7eb", borderRadius: "10px", overflow: "hidden" }}>
            <Table>
                <TableHead sx={{ backgroundColor: "#f9fafb" }}>
                    <TableRow>
                        <TableCell sx={headerSx}>Documento</TableCell>
                        <TableCell sx={headerSx}>Estado</TableCell>
                        <TableCell sx={headerSx}>Archivo</TableCell>
                        <TableCell sx={{ ...headerSx, textAlign: "right" }}>Acciones</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {documentos.map((doc) => (
                        <TableRow
                            key={doc.id}
                            sx={{
                                "&:last-child td": { border: 0 },
                                "&:hover": { backgroundColor: "#f9fafb" },
                                transition: "background-color 0.15s",
                            }}
                        >
                            {/* Documento */}
                            <TableCell sx={{ borderBottom: "1px solid #f3f4f6", paddingY: "1rem" }}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                    <Box
                                        sx={{
                                            width: 36,
                                            height: 36,
                                            borderRadius: "8px",
                                            backgroundColor: "#dbeafe",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}
                                    >
                                        {TIPO_ICON[doc.tipo]}
                                    </Box>
                                    <Typography
                                        sx={{
                                            fontFamily: "var(--font-madani-regular)",
                                            fontSize: "0.875rem",
                                            color: "#111827",
                                        }}
                                    >
                                        {doc.nombre}
                                    </Typography>
                                </Box>
                            </TableCell>

                            {/* Estado */}
                            <TableCell sx={{ borderBottom: "1px solid #f3f4f6" }}>
                                <Badge estado={doc.estado} />
                            </TableCell>

                            {/* Archivo */}
                            <TableCell sx={{ borderBottom: "1px solid #f3f4f6" }}>
                                {doc.archivo ? (
                                    <Typography
                                        sx={{
                                            fontFamily: "var(--font-madani-regular)",
                                            fontSize: "0.8rem",
                                            color: "#0e7490",
                                        }}
                                    >
                                        {doc.archivo}
                                    </Typography>
                                ) : (
                                    doc.estado !== "validada" && (
                                        <Button
                                            size="small"
                                            variant="contained"
                                            onClick={() => onSubir?.(doc.id)}
                                            sx={{
                                                backgroundColor: "rgba(55, 58, 58, 1)",
                                                fontFamily: "var(--font-madani-regular)",
                                                fontSize: "0.75rem",
                                                textTransform: "none",
                                                borderRadius: "8px",
                                                px: 2.5,
                                                py: 0.75,
                                                boxShadow: "none",
                                                transition: "background-color 0.25s ease, transform 0.15s ease, box-shadow 0.25s ease",
                                                "&:hover": {
                                                    backgroundColor: "rgba(75, 78, 78, 1)",
                                                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                                                    transform: "translateY(-1px)",
                                                },
                                                "&:active": {
                                                    transform: "translateY(0)",
                                                    boxShadow: "none",
                                                },
                                            }}
                                        >
                                            Subir Archivo
                                        </Button>
                                    )
                                )}
                            </TableCell>

                            {/* Acciones */}
                            <TableCell sx={{ borderBottom: "1px solid #f3f4f6", textAlign: "right" }}>
                                {doc.archivo ? (
                                    <Box sx={{ display: "flex", gap: 0.5, justifyContent: "flex-end" }}>
                                        <Tooltip title="Ver archivo">
                                            <IconButton size="small" onClick={() => onVer?.(doc.id)} sx={{ color: "#6b7280" }}>
                                                <VisibilityOutlined sx={{ fontSize: 18 }} />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Eliminar">
                                            <IconButton size="small" onClick={() => onEliminar?.(doc.id)} sx={{ color: "#6b7280" }}>
                                                <DeleteOutline sx={{ fontSize: 18 }} />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                ) : (
                                    <IconButton size="small" sx={{ color: "#d1d5db" }}>
                                        <MoreHorizOutlined sx={{ fontSize: 18 }} />
                                    </IconButton>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}