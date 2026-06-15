/** Animated radar-pulse beacon used on the home page and loading screen. */

interface BeaconProps {
  size?: 'sm' | 'lg'
  icon?: React.ReactNode
}

export function BeaconPulse({ size = 'lg', icon }: BeaconProps) {
  const containerSize = size === 'lg' ? 120 : 72
  const coreSize      = size === 'lg' ? 52  : 30

  return (
    <div
      className="beacon-container"
      style={{ width: containerSize, height: containerSize }}
    >
      <div className="beacon-ring" />
      <div className="beacon-ring" />
      <div className="beacon-ring" />
      <div
        className="beacon-core"
        style={{ width: coreSize, height: coreSize }}
      >
        {icon}
      </div>
    </div>
  )
}
