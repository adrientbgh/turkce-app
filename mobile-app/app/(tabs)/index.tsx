import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 20 }}>
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-paper-900">Merhaba! 👋</Text>
          <Text className="text-sm text-paper-500 mt-1">Continue your Turkish journey</Text>
        </View>

        {/* Streak + XP */}
        <View className="flex-row gap-3 mb-6">
          <View className="flex-1 bg-white rounded-2xl p-4" style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3 }}>
            <Text className="text-terra-400 text-2xl">🔥</Text>
            <Text className="text-2xl font-bold text-paper-900 mt-1">7</Text>
            <Text className="text-xs text-paper-500">day streak</Text>
          </View>
          <View className="flex-1 bg-white rounded-2xl p-4" style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3 }}>
            <Text className="text-gold-400 text-2xl">⭐</Text>
            <Text className="text-2xl font-bold text-paper-900 mt-1">340</Text>
            <Text className="text-xs text-paper-500">total XP</Text>
          </View>
        </View>

        {/* Today's tasks */}
        <View className="mb-6">
          <Text className="text-xs font-semibold uppercase tracking-widest text-paper-500 mb-3">Today's Tasks</Text>
          <View className="bg-white rounded-2xl overflow-hidden" style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3 }}>
            {[
              { label: 'Vocabulary Review', count: 12, color: '#6d9475' },
              { label: '2 Exercises Pending', count: 2, color: '#9a85c8' },
              { label: 'Daily Review', count: 5, color: '#d9826a' },
            ].map((task, i) => (
              <TouchableOpacity
                key={task.label}
                className={`flex-row items-center px-4 py-3 ${i > 0 ? 'border-t border-paper-100' : ''}`}
              >
                <View className="w-1 h-8 rounded-full mr-3" style={{ backgroundColor: task.color }} />
                <Text className="flex-1 text-sm font-medium text-paper-800">{task.label}</Text>
                <View className="w-6 h-6 rounded-full bg-sage-100 items-center justify-center">
                  <Text className="text-xs text-sage-600 font-bold">{task.count}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Word of the day */}
        <View className="bg-sage-500 rounded-2xl p-5">
          <Text className="text-xs text-sage-200 uppercase tracking-widest mb-2">Word of the Day</Text>
          <Text className="text-2xl font-bold text-white">güzel</Text>
          <Text className="text-sage-200 mt-1">beautiful, nice</Text>
          <Text className="text-sm text-sage-100 mt-2 italic">"İstanbul çok güzel." — Istanbul is very beautiful.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
