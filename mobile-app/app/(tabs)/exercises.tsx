import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const exercises = [
  { id: '1', title: 'Greetings Quiz', type: 'multiple_choice', dueDate: 'Today', isNew: true },
  { id: '2', title: 'Fill the Blank — Numbers', type: 'fill_blank', dueDate: 'Tomorrow', isNew: false },
  { id: '3', title: 'Match Colors', type: 'match_pairs', dueDate: 'Mar 28', isNew: false },
]

const typeColors: Record<string, string> = {
  multiple_choice: '#6d9475',
  fill_blank: '#9a85c8',
  match_pairs: '#d9826a',
}

export default function ExercisesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-paper-100">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 20 }}>
        <Text className="text-xl font-bold text-paper-900 mb-6">Exercises</Text>

        <View className="gap-3">
          {exercises.map((ex) => (
            <TouchableOpacity
              key={ex.id}
              className="bg-white rounded-2xl p-4 flex-row items-center"
              style={{ shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 3 }}
            >
              <View
                className="w-1 self-stretch rounded-full mr-3"
                style={{ backgroundColor: typeColors[ex.type] ?? '#6d9475' }}
              />
              <View className="flex-1">
                <View className="flex-row items-center gap-2">
                  <Text className="text-sm font-semibold text-paper-900">{ex.title}</Text>
                  {ex.isNew && (
                    <View className="w-2 h-2 rounded-full bg-sage-400" />
                  )}
                </View>
                <Text className="text-xs text-paper-500 mt-0.5">Due {ex.dueDate}</Text>
              </View>
              <Text className="text-xs text-paper-400 font-medium">→</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
