import { View, Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, router } from 'expo-router'

export default function ExerciseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()

  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <View className="flex-row items-center px-5 py-4 border-b border-paper-200">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Text className="text-sage-500 font-medium">← Back</Text>
        </TouchableOpacity>
        <Text className="text-base font-semibold text-paper-900 flex-1">Exercise</Text>
      </View>
      <View className="flex-1 items-center justify-center px-5">
        <Text className="text-lg font-bold text-paper-900 mb-2">Exercise #{id}</Text>
        <Text className="text-sm text-paper-500 text-center">Exercise runner — coming in Phase 3.</Text>
      </View>
    </SafeAreaView>
  )
}
