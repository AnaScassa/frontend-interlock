import DeviceCard from './DeviceCard.jsx'

function DeviceList({ devices, onActionComplete }) {
  if (devices.length === 0) {
    return <p className="status-message">Nenhum dispositivo encontrado.</p>
  }

  return (
    <div className="device-list">
      {devices.map((device) => (
        <DeviceCard key={device.id} device={device} onActionComplete={onActionComplete}/>
      ))}
    </div>
  )
}

export default DeviceList
