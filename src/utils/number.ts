const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

/** Rupiah bilangan bulat, mis. "Rp 20.000". */
export const formatCurrency = (value: number) => rupiah.format(value).replace(/ /g, ' ')
