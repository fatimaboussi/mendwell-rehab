import { PageHeader } from '../components/ui'
import { useTitle } from '../useTitle'
// Task 6 builds the story.
export function Journey() {
  useTitle('Your recovery journey')
  return <PageHeader title="Your recovery journey" />
}
