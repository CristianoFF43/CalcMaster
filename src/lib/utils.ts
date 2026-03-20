export function cn(...parts: Array<string | undefined | null | false>) {
  return parts.filter(Boolean).join(' ')
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('pt-BR').format(value)
}
