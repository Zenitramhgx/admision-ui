import {
    CheckCircle,
    ErrorOutline,
    PendingOutlined,
    RadioButtonUnchecked,
} from "@mui/icons-material";
import { Box, Typography } from "@mui/material";

export type BadgeEstado = "validada" | "pendiente" | "no_cargado" | "revision";

interface BadgeProps {
    estado: BadgeEstado;
}

const CONFIG: Record<BadgeEstado, {
    label: string;
    color: string;
    icon: React.ReactNode;
}> = {
    validada: {
        label: "Validada",
        color: "#16a34a",
        icon: <CheckCircle sx={{ fontSize: 18 }} />,
    },
    pendiente: {
        label: "Pendiente",
        color: "#e11d48",
        icon: <PendingOutlined sx={{ fontSize: 18 }} />,
    },
    no_cargado: {
        label: "No cargado",
        color: "#9ca3af",
        icon: <RadioButtonUnchecked sx={{ fontSize: 18 }} />,
    },
    revision: {
        label: "Pendiente de revisión",
        color: "#b45309",
        icon: <ErrorOutline sx={{ fontSize: 18 }} />,
    },
};

export default function Badge({ estado }: BadgeProps) {
    const { label, color, icon } = CONFIG[estado];

    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color }}>
            {icon}
            <Typography
                sx={{
                    fontFamily: "var(--font-madani-semi-bold)",
                    fontSize: "0.875rem",
                    color,
                }}
            >
                {label}
            </Typography>
        </Box>
    );
}