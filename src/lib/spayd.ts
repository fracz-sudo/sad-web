/**
 * SPAYD (Short Payment Descriptor) – Czech QR Payment Standard
 *
 * Generates a string compatible with Czech banking apps.
 * Format: SPD*1.0*ACC:[IBAN]*AM:[AMOUNT]*CC:CZK*MSG:[MESSAGE]*X-VS:[VS]
 *
 * @see https://qr-platba.cz/pro-vyvojare/specifikace-formatu/
 */

/** Placeholder IBAN – replace with real bank account */
export const MY_IBAN = "CZ0000000000000000000000";

export interface SpaydParams {
    /** Total amount in CZK */
    amount: number;
    /** Payment message (max 60 chars, ASCII only – diacritics stripped) */
    message: string;
    /** Optional variable symbol */
    variableSymbol?: string;
    /** IBAN override (defaults to MY_IBAN) */
    iban?: string;
}

/**
 * Strip Czech diacritics and non-ASCII chars from a string.
 * Czech banking QR codes require plain ASCII in the message field.
 */
function stripDiacritics(str: string): string {
    return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\x20-\x7E]/g, "");
}

/**
 * Generate a SPAYD payment string for Czech QR code payments.
 */
export function generateSpaydString({
    amount,
    message,
    variableSymbol,
    iban = MY_IBAN,
}: SpaydParams): string {
    const parts: string[] = [
        "SPD*1.0",
        `ACC:${iban}`,
        `AM:${amount.toFixed(2)}`,
        "CC:CZK",
    ];

    // Message – strip diacritics, trim to 60 chars
    const cleanMsg = stripDiacritics(message).substring(0, 60);
    if (cleanMsg) {
        parts.push(`MSG:${cleanMsg}`);
    }

    // Variable symbol
    if (variableSymbol) {
        parts.push(`X-VS:${variableSymbol}`);
    }

    return parts.join("*");
}

/**
 * Generate a simple order ID (timestamp-based).
 * In production, this would come from a backend.
 */
export function generateOrderId(): string {
    const now = new Date();
    const date = now.toISOString().slice(2, 10).replace(/-/g, "");
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${date}-${rand}`;
}
