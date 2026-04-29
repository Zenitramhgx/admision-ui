import { Box, LinearProgress, Typography } from "@mui/material";

interface ProgressBarProps {
    total: number;
    completados: number;
    label?: string;
}

export default function ProgressBar({ total, completados, label = "ESTADO DEL EXPEDIENTE" }: ProgressBarProps) {
    const porcentaje = total > 0 ? Math.round((completados / total) * 100) : 0;

    return (
        <Box
            sx={{
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "1.25rem 1.5rem",
                marginBottom: "1.5rem",
            }}
        >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                <Box>
                    <Typography
                        sx={{
                            fontSize: "0.7rem",
                            color: "#6b7280",
                            fontFamily: "var(--font-madani-semi-bold)",
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                            marginBottom: "0.2rem",
                        }}
                    >
                        {label}
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: "0.875rem",
                            color: "#374151",
                            fontFamily: "var(--font-madani-regular)",
                        }}
                    >
                        {completados} de {total} Documentos
                    </Typography>
                </Box>
                <Typography
                    sx={{
                        fontSize: "1rem",
                        fontFamily: "var(--font-madani-bold)",
                        color: porcentaje === 100 ? "#15803d" : "#374151",
                        textAlign: "right",
                    }}
                >
                    {porcentaje}%
                    <Typography
                        component="span"
                        sx={{
                            display: "block",
                            fontSize: "0.75rem",
                            fontFamily: "var(--font-madani-regular)",
                            color: "#6b7280",
                        }}
                    >
                        Completado
                    </Typography>
                </Typography>
            </Box>

            <LinearProgress
                variant="determinate"
                value={porcentaje}
                sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "#e5e7eb",
                    "& .MuiLinearProgress-bar": {
                        borderRadius: 4,
                        backgroundColor: porcentaje === 100 ? "#15803d" : "#f59e0b",
                    },
                }}
            />
        </Box>
    );
}