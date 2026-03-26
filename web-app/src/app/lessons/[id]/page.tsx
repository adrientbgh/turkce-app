import { WhiteboardCanvas } from '@/components/lesson/whiteboard-canvas'

export default function LessonPage({ params }: { params: { id: string } }) {
  return <WhiteboardCanvas lessonId={params.id} />
}
