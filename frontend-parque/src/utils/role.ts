import type { Module, Role } from "../types/auth";

export const getHomeRoute = (_role: Role, module: Module): string => {
  if (module === "ENTRADA") return "/entrada";
  if (module === "LANCHONETE") return "/lanchonete";
  return "/login";
};

export const canAccessRelatorios = (role: Role): boolean => role === "ADMIN";

export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value,
  );

const priceFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Converte um número (ex.: 1234.5) para o texto do campo de preço ("1.234,50"). */
export const priceToInput = (value: number): string =>
  priceFormatter.format(value);

/** Máscara de moeda: mantém só os dígitos e trata os 2 últimos como centavos. */
export const maskPriceInput = (raw: string): string => {
  const digits = raw.replace(/\D/g, "").slice(0, 12);
  if (!digits) return "";
  return priceFormatter.format(Number(digits) / 100);
};

/** Converte o texto do campo ("1.234,50") de volta para número (1234.5). */
export const parsePriceInput = (text: string): number =>
  Number(text.replace(/\./g, "").replace(",", "."));

export const formatDate = (date: string): string =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));

export const formatTime = (date: string): string =>
  new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
