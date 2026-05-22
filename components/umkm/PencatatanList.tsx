import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { usePencatatanKeuangan } from "../../hooks/usePencatatanKeuangan";
import { formatRupiah } from "../../utils/currency";

type PencatatanData = ReturnType<typeof usePencatatanKeuangan>;

export function PencatatanList({ pencatatan }: { pencatatan: PencatatanData }) {
  const {
    state: { transaksiList },
    actions: { handleDeleteTransaksi },
    computed: { totalPemasukan, totalPengeluaran, saldo },
  } = pencatatan;

  return (
    <View className="mx-4 mb-10">
      {/* Saldo Box */}
      <View className="bg-blue-600 rounded-2xl p-5 mb-5 shadow-sm">
        <Text className="text-blue-100 text-sm font-medium mb-1">
          Total Saldo Keuangan
        </Text>
        <Text className="text-white text-3xl font-extrabold mb-4">
          {formatRupiah(saldo)}
        </Text>
        <View className="flex-row">
          <View className="flex-1">
            <Text className="text-blue-100 text-xs font-medium mb-1">
              Pemasukan
            </Text>
            <Text className="text-green-300 text-base font-bold">
              +{formatRupiah(totalPemasukan)}
            </Text>
          </View>
          <View className="w-[1px] bg-blue-400 mx-3"></View>
          <View className="flex-1">
            <Text className="text-blue-100 text-xs font-medium mb-1">
              Pengeluaran
            </Text>
            <Text className="text-red-300 text-base font-bold">
              -{formatRupiah(totalPengeluaran)}
            </Text>
          </View>
        </View>
      </View>

      <Text className="text-base font-bold text-gray-900 mb-3 px-1">
        Riwayat Transaksi
      </Text>

      {transaksiList.length === 0 ? (
        <View className="bg-gray-50 border border-gray-200 border-dashed rounded-xl p-6 items-center">
          <Text className="text-4xl mb-2">💸</Text>
          <Text className="text-gray-500 font-medium text-center">
            Belum ada transaksi yang dicatat.
          </Text>
        </View>
      ) : (
        <View className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {transaksiList.map((item, index) => {
            const isPemasukan = item.type === "pemasukan";
            return (
              <View
                key={item.id}
                className={`flex-row items-center p-4 bg-white ${
                  index !== transaksiList.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                <View
                  className={`w-10 h-10 rounded-full justify-center items-center mr-3 ${
                    isPemasukan ? "bg-green-100" : "bg-red-100"
                  }`}
                >
                  <Ionicons
                    name={isPemasukan ? "arrow-down" : "arrow-up"}
                    size={20}
                    color={isPemasukan ? "#16A34A" : "#DC2626"}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-bold text-gray-900">
                    {item.category}
                  </Text>
                  <Text className="text-[11px] text-gray-500">
                    {item.date} {item.note ? `• ${item.note}` : ""}
                  </Text>
                </View>
                <View className="items-end mr-2">
                  <Text
                    className={`text-sm font-bold ${
                      isPemasukan ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {isPemasukan ? "+" : "-"}
                    {formatRupiah(item.amount)}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => handleDeleteTransaksi(item.id)}
                  className="p-2"
                >
                  <Ionicons name="trash-outline" size={18} color="#9CA3AF" />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}
