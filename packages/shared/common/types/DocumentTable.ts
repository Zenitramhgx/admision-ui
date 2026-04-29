import { type BadgeEstado } from "../badge/Badge";

export interface DocumentoRow {
    id: string;
    nombre: string;
    tipo: "acta" | "curp" | "certificado" | "domicilio" | "otro";
    estado: BadgeEstado;
    archivo?: string;
}

export interface DocumentTableProps {
    documentos: DocumentoRow[];
    onVer?: (id: string) => void;
    onEliminar?: (id: string) => void;
    onSubir?: (id: string) => void;
}