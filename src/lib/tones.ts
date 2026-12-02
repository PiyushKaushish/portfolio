// Tailwind needs whole class names in source, so each colour's classes are listed out.
export const tone = {
  green: { text: "text-green", bg: "bg-green", soft: "bg-green/10", border: "border-green/40", top: "border-t-green" },
  blue: { text: "text-blue", bg: "bg-blue", soft: "bg-blue/10", border: "border-blue/40", top: "border-t-blue" },
  purple: { text: "text-purple", bg: "bg-purple", soft: "bg-purple/10", border: "border-purple/40", top: "border-t-purple" },
  orange: { text: "text-orange", bg: "bg-orange", soft: "bg-orange/10", border: "border-orange/40", top: "border-t-orange" },
  yellow: { text: "text-yellow", bg: "bg-yellow", soft: "bg-yellow/10", border: "border-yellow/40", top: "border-t-yellow" },
  red: { text: "text-red", bg: "bg-red", soft: "bg-red/10", border: "border-red/40", top: "border-t-red" },
  ink: { text: "text-ink", bg: "bg-ink", soft: "bg-ink/10", border: "border-ink/40", top: "border-t-ink" },
  mute: { text: "text-mute", bg: "bg-mute", soft: "bg-mute/10", border: "border-mute/40", top: "border-t-mute" },
} as const;

export type ToneName = keyof typeof tone;
