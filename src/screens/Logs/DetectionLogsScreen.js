/**
 * Detection Logs — chronological vehicle-detection events.
 * Shows an empty state until the detection stream is connected.
 */

import { MaterialCommunityIcons } from '@expo/vector-icons';
import Card from '../../components/Card';
import EmptyState from '../../components/EmptyState';
import PageHeading from '../../components/PageHeading';
import ScreenLayout from '../../components/ScreenLayout';
import { theme } from '../../constants';

export default function DetectionLogsScreen() {
  return (
    <ScreenLayout subtitle="Detection Logs">
      <PageHeading
        eyebrow="Records"
        title="Detection Logs"
        description="Vehicle detections captured across all intersections."
      />

      <Card>
        <EmptyState
          icon={
            <MaterialCommunityIcons
              name="format-list-bulleted"
              size={30}
              color={theme.colors.primary}
            />
          }
          title="No detections yet"
          message="Detection events will appear here once the cameras are online and the detection service is running."
        />
      </Card>
    </ScreenLayout>
  );
}
