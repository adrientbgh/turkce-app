import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProgressScreen() {
  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 20 }}>
        <Text className="text-xl font-bold text-paper-900 mb-6">Progress</Text>

        {/* Stats grid */}
        <View className="flex-row flex-wrap gap-3 mb-6">
          {[
            { label: 'Exercises Done', value: '23', color: '#4e7a56' },
            { label: 'Words Learned', value: '148', color: '#9a85c8' },
            { label: 'Avg Accuracy', value: '78%', color: '#d4a82a' },
            { label: 'Study Days', value: '12', color: '#d9826a' },
          ].map((stat) => (
            <View
              key={stat.label}
              className="bg-white rounded-2xl p-4"
              style={{ width: '48%', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3 }}
            >
              <Text style={{ fontSize: 28, fontWeight: '700', color: stat.color }}>{stat.value}</Text>
              <Text className="text-xs text-paper-500 mt-1">{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Achievements */}
        <Text className="text-xs font-semibold uppercase tracking-widest text-paper-500 mb-3">Achievements</Text>
        <View className="bg-white rounded-2xl p-4" style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3 }}>
          {[
            { emoji: '🎯', label: 'First Exercise', unlocked: true },
            { emoji: '🔥', label: '7-Day Streak', unlocked: true },
            { emoji: '📚', label: '100 Words', unlocked: false },
          ].map((badge) => (
            <View key={badge.label} className={`flex-row items-center gap-3 py-2 ${badge.unlocked ? '' : 'opacity-40'}`}>
              <Text className="text-2xl">{badge.emoji}</Text>
              <Text className="text-sm font-medium text-paper-800">{badge.label}</Text>
              {badge.unlocked && <Text className="ml-auto text-xs text-sage-500">✓</Text>}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
