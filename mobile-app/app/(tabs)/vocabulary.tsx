import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const words = [
  { tr: 'merhaba', en: 'hello', cefr: 'A1', mastery: 90 },
  { tr: 'günaydın', en: 'good morning', cefr: 'A1', mastery: 65 },
  { tr: 'teşekkür ederim', en: 'thank you', cefr: 'A1', mastery: 45 },
  { tr: 'lütfen', en: 'please', cefr: 'A1', mastery: 80 },
  { tr: 'evet', en: 'yes', cefr: 'A1', mastery: 100 },
]

export default function VocabularyScreen() {
  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 20 }}>
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-xl font-bold text-paper-900">Vocabulary</Text>
          <TouchableOpacity className="bg-sage-400 px-4 py-2 rounded-xl">
            <Text className="text-white text-sm font-semibold">Review</Text>
          </TouchableOpacity>
        </View>

        <View className="gap-3">
          {words.map((word) => (
            <TouchableOpacity
              key={word.tr}
              className="bg-white rounded-2xl p-4"
              style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3 }}
            >
              <View className="flex-row items-start justify-between">
                <View className="flex-1">
                  <Text className="text-base font-bold text-paper-900">{word.tr}</Text>
                  <Text className="text-sm text-paper-500">{word.en}</Text>
                </View>
                <View className="items-end gap-1">
                  <View className="bg-gold-100 px-2 py-0.5 rounded">
                    <Text className="text-xs text-gold-700 font-semibold">{word.cefr}</Text>
                  </View>
                  <Text className="text-xs text-sage-500 font-mono">{word.mastery}%</Text>
                </View>
              </View>
              {/* Mastery bar */}
              <View className="h-1.5 bg-paper-200 rounded-full mt-3">
                <View
                  className="h-full bg-sage-400 rounded-full"
                  style={{ width: `${word.mastery}%` }}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
