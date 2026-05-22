export const formatRupiah = (num: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
};

// Mengubah string angka menjadi format ribuan (tanpa simbol Rp) untuk input form
export const formatNumberInput = (value: string) => {
  if (!value) return "";
  const numericString = value.replace(/[^0-9]/g, "");
  return numericString.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

// Menghapus titik/pemisah untuk disimpan sebagai nilai murni
export const parseNumberInput = (value: string) => {
  return value.replace(/[^0-9]/g, "");
};
