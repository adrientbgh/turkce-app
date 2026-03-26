import { View, Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, router } from 'expo-router'

export default function VocabDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()

  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <View className="flex-row items-center px-5 py-4">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Text className="text-sage-500 font-medium">← Back</Text>
        </TouchableOpacity>
      </View>
      <View className="flex-1 items-center justify-center px-5">
        <View className="bg-white rounded-3xl p-8 w-full items-center" style={{ shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12 }}>
          <Text className="text-4xl font-bold text-paper-900 mb-2">merhaba</Text>
          <Text className="text-lg text-paper-500">hello</Text>
          <Text className="text-sm text-paper-400 mt-4 text-center italic">"Merhaba, nasılsınız?"</Text>
        </View>
      </View>
    </SafeAreaView>
  )
}
