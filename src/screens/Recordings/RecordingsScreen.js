/**
 * Recordings — saved camera clips from the intersections.
 * Shows an empty state until recordings are available.
 */

import { Ionicons } from '@expo/vector-icons';
import Card from '../../components/Card';
import EmptyState from '../../components/EmptyState';
import PageHeading from '../../components/PageHeading';
import ScreenLayout from '../../components/ScreenLayout';
import { theme } from '../../constants';

export default function RecordingsScreen() {
  return (
    <ScreenLayout subtitle="Recordings">
      <PageHeading
        eyebrow="Media"
        title="Recordings"
        description="Review and download saved footage from the traffic cameras."
      />

      <Card>
        <EmptyState
          icon={
            <Ionicons name="videocam-outline" size={30} color={theme.colors.primary} />
          }
          title="No recordings available"
          message="Recorded clips will show up here once the cameras start capturing footage."
        />
      </Card>
    </ScreenLayout>
  );
}
