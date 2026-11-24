import { Github, Globe, Linkedin, Mail, Phone, type LucideIcon } from "lucide-react"
import type { IconName } from "@/typings"

/**
 * Ponte entre o dado serializado e o componente React. O currículo guarda
 * apenas o nome do ícone ("phone"), porque um componente do lucide-react não
 * sobrevive a um JSON.
 */
export const ICONS: Record<IconName, LucideIcon> = {
    phone: Phone,
    mail: Mail,
    linkedin: Linkedin,
    github: Github,
    globe: Globe,
}
