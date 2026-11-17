// Visar värdet, eller en streckad "Fyll i"-ruta om det saknas
export function Fill({ value, what }: { value?: string; what: string }) {
  return value ? <>{value}</> : <span className="ph-text">Fyll i: {what}</span>;
}
