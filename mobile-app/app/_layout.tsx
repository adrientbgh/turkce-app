import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import '../global.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60 * 1000 },
  },
})

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="dark" backgroundColor="#faf7f2" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="exercise/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="vocabulary/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="lesson-summary/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="review" options={{ presentation: 'modal' }} />
      </Stack>
    </QueryClientProvider>
  )
}
