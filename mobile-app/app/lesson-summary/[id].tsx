import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'

export default function LessonSummaryScreen() {
  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <View className="flex-row items-center px-5 py-4 border-b border-paper-200">
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-sage-500 font-medium">← Back</Text>
        </TouchableOpacity>
        <Text className="text-base font-semibold text-paper-900 ml-4">Lesson Summary</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text className="text-xl font-bold text-paper-900 mb-2">Selamlaşma</Text>
        <Text className="text-sm text-paper-500 mb-6">March 26, 2026</Text>
        <View className="bg-white rounded-2xl p-4 mb-4">
          <Text className="text-xs font-semibold uppercase tracking-widest text-paper-400 mb-3">Key Vocabulary</Text>
          {['merhaba — hello', 'günaydın — good morning'].map((w) => (
            <View key={w} className="flex-row py-1.5 border-b border-paper-100">
              <Text className="text-sm text-paper-800">{w}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
