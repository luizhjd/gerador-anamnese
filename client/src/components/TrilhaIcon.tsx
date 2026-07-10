import {
  Building2,
  GraduationCap,
  Microscope,
  Stethoscope,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";

const ICONES: Record<string, LucideIcon> = {
  GraduationCap,
  Store,
  Building2,
  Microscope,
  Stethoscope,
  Users,
};

export default function TrilhaIcon({ nome, className }: { nome: string; className?: string }) {
  const Icone = ICONES[nome] ?? GraduationCap;
  return <Icone className={className} />;
}
