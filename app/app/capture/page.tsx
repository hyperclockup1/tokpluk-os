import { CaptureForm } from '@/components/capture/capture-form'
import { WeeklyPillarCounter } from '@/components/capture/weekly-pillar-counter'
import { RecentEntries } from '@/components/capture/recent-entries'

export default function CapturePage() {
  return (
    <div style={{ padding: '32px 22px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 10, color: '#4A4845', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Tokpluk Personal OS
          </div>
          <div style={{ fontSize: 24, color: '#E8E4DC', fontWeight: 400 }}>
            Today
          </div>
        </div>
      </div>

      <div style={{ marginTop: '28px' }}>
        <CaptureForm />
      </div>

      <div style={{ marginTop: '28px' }}>
        <WeeklyPillarCounter />
      </div>

      <div style={{ marginTop: '28px' }}>
        <RecentEntries />
      </div>
    </div>
  )
}
