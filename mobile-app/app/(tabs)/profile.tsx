import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 20 }}>
        {/* Avatar */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 rounded-full bg-sage-200 items-center justify-center mb-3">
            <Text className="text-3xl">👤</Text>
          </View>
          <Text className="text-lg font-bold text-paper-900">Ahmet Yılmaz</Text>
          <Text className="text-sm text-paper-500">Student · B1 Level</Text>
        </View>

        {/* Settings sections */}
        {['Notifications', 'Language', 'Account', 'About'].map((section) => (
          <TouchableOpacity
            key={section}
            className="bg-white rounded-2xl px-4 py-3 mb-3 flex-row items-center justify-between"
            style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3 }}
          >
            <Text className="text-sm font-medium text-paper-800">{section}</Text>
            <Text className="text-paper-400">›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}
