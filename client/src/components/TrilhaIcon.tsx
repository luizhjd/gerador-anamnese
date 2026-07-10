import {
  Building2,
  GraduationCap,
  HeartPulse,
  Microscope,
  Stethoscope,
  Store,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

const ICONES: Record<string, LucideIcon> = {
  GraduationCap,
  HeartPulse,
  Store,
  Building2,
  Microscope,
  Stethoscope,
  Target,
  Users,
};

export default function TrilhaIcon({ nome, className }: { nome: string; className?: string }) {
  const Icone = ICONES[nome] ?? GraduationCap;
  return <Icone className={className} />;
}
