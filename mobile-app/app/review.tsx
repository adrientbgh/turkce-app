import { View, Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'

export default function ReviewScreen() {
  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <View className="flex-row items-center px-5 py-4 border-b border-paper-200">
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-sage-500 font-medium">Close</Text>
        </TouchableOpacity>
        <Text className="text-base font-semibold text-paper-900 ml-4">Spaced Repetition Review</Text>
      </View>
      <View className="flex-1 items-center justify-center px-5">
        <View className="bg-white rounded-3xl p-8 w-full items-center mb-8" style={{ shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12 }}>
          <Text className="text-4xl font-bold text-paper-900">teşekkür ederim</Text>
          <Text className="text-sm text-paper-400 mt-2">Tap to reveal</Text>
        </View>
        <View className="flex-row gap-4 w-full">
          <TouchableOpacity className="flex-1 bg-terra-100 rounded-2xl py-4 items-center">
            <Text className="text-terra-600 font-bold">Again</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-paper-200 rounded-2xl py-4 items-center">
            <Text className="text-paper-700 font-bold">Hard</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-sage-100 rounded-2xl py-4 items-center">
            <Text className="text-sage-600 font-bold">Good</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-sage-500 rounded-2xl py-4 items-center">
            <Text className="text-white font-bold">Easy</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}
