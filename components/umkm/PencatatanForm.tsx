import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { usePencatatanKeuangan } from "../../hooks/usePencatatanKeuangan";
import { formatNumberInput, parseNumberInput } from "../../utils/currency";

type PencatatanData = ReturnType<typeof usePencatatanKeuangan>;

export function PencatatanForm({ pencatatan }: { pencatatan: PencatatanData }) {
  const {
    state: {
      type,
      setType,
      amount,
      setAmount,
      category,
      setCategory,
      note,
      setNote,
      error,
    },
    actions: { handleAddTransaksi },
  } = pencatatan;

  return (
    <View className="bg-white rounded-xl p-4 mx-4 mb-4 border border-gray-200">
      <Text className="text-base font-bold text-gray-900 mb-4">
        Tambah Transaksi Baru
      </Text>

      {error ? (
        <View className="bg-red-50 p-3 mb-4 rounded-lg flex-row items-center border border-red-200">
          <Ionicons name="alert-circle-outline" size={20} color="#DC2626" />
          <Text className="text-red-700 font-medium ml-2 text-[13px] flex-1">
            {error}
          </Text>
        </View>
      ) : null}

      <View className="flex-row gap-2 mb-4">
        <TouchableOpacity
          className={`flex-1 py-2.5 rounded-lg flex-row justify-center items-center border ${
            type === "pemasukan"
              ? "bg-green-50 border-green-500"
              : "bg-white border-gray-300"
          }`}
          onPress={() => setType("pemasukan")}
        >
          <Ionicons
            name="arrow-down-circle"
            size={18}
            color={type === "pemasukan" ? "#16A34A" : "#6B7280"}
            className="mr-1"
          />
          <Text
            className={`text-sm font-semibold ml-1 ${
              type === "pemasukan" ? "text-green-700" : "text-gray-600"
            }`}
          >
            Pemasukan
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 py-2.5 rounded-lg flex-row justify-center items-center border ${
            type === "pengeluaran"
              ? "bg-red-50 border-red-500"
              : "bg-white border-gray-300"
          }`}
          onPress={() => setType("pengeluaran")}
        >
          <Ionicons
            name="arrow-up-circle"
            size={18}
            color={type === "pengeluaran" ? "#DC2626" : "#6B7280"}
            className="mr-1"
          />
          <Text
            className={`text-sm font-semibold ml-1 ${
              type === "pengeluaran" ? "text-red-700" : "text-gray-600"
            }`}
          >
            Pengeluaran
          </Text>
        </TouchableOpacity>
      </View>

      <Text className="text-[13px] text-gray-600 mb-1.5">Jumlah (Rp)</Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900 mb-3"
        placeholder="Contoh: 150.000"
        keyboardType="numeric"
        value={formatNumberInput(amount)}
        onChangeText={(t) => setAmount(parseNumberInput(t))}
      />

      <Text className="text-[13px] text-gray-600 mb-1.5">
        Kategori / Nama Transaksi
      </Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900 mb-3"
        placeholder={
          type === "pemasukan"
            ? "Contoh: Penjualan produk, DP Catering"
            : "Contoh: Beli Bahan Baku, Listrik"
        }
        value={category}
        onChangeText={setCategory}
      />

      <Text className="text-[13px] text-gray-600 mb-1.5">
        Deskripsi / Catatan Tambahan (Opsional)
      </Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white text-gray-900 mb-4"
        placeholder="Catatan tambahan bila perlu"
        value={note}
        onChangeText={setNote}
      />

      <TouchableOpacity
        className="bg-blue-600 py-3.5 rounded-xl justify-center items-center flex-row"
        onPress={handleAddTransaksi}
      >
        <Ionicons name="add-circle" size={20} color="#fff" />
        <Text className="text-white text-base font-bold ml-2">
          Simpan Transaksi
        </Text>
      </TouchableOpacity>
    </View>
  );
}
