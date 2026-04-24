/**
 * Format a number as Philippine peso (PHP).
 */
export function formatPeso(value) {
    if (value == null || Number.isNaN(Number(value))) {
        return '—';
    }

    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
}
