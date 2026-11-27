import { useState } from 'react'
import { findDevice, setDevicePower } from '../services/deviceService.js'

function DeviceCard({ device, onActionComplete }) {
  const isOn = device.usb1 === true && device.usb2 === true
  const statusLabel = isOn ? 'Ligado' : 'Desligado'
  const [pendingAction, setPendingAction] = useState(null)
  const [actionError, setActionError] = useState('')
  const [actionMessage, setActionMessage] = useState('')

  async function handlePowerAction(action) {
    setPendingAction(action)
    setActionError('')
    setActionMessage('')

    try {
      await setDevicePower(device.id, action)
      setActionMessage('Comando enviado. Atualizando estado...')
      onActionComplete()
    } catch (requestError) {
      setActionError(requestError.message)
    } finally {
      setPendingAction(null)
    }
  }

  async function handleFindAction() {
    setPendingAction('find')
    setActionError('')
    setActionMessage('')

    try {
      await findDevice(device.id, isOn)
      setActionMessage('Find finalizado. O estado anterior foi restaurado.')
      onActionComplete()
    } catch (requestError) {
      setActionError(requestError.message)
    } finally {
      setPendingAction(null)
    }
  }

  return (
    <article className="device-card">
      <div className="device-card__header">
        <h2>Dispositivo</h2>
        <span className={`device-card__status ${isOn ? 'device-card__status--on' : 'device-card__status--off'}`}>
          {statusLabel}
        </span>
      </div>

      <div className="device-card__details">
        <span className="device-card__label">ID</span>
        <code className="device-card__id">{device.id}</code>
      </div>

      <div className="device-card__controls">
        <p className="device-card__controls-label">Controle do dispositivo</p>
        <div className="device-card__actions">
          <button className="device-card__button device-card__button--on" type="button" 
            onClick={() => handlePowerAction('on')} disabled={pendingAction !== null} aria-label={`Ligar dispositivo ${device.id}`}
          >
            <svg className="device-card__button-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.36 6.64a9 9 0 1 1-12.72 0" />
              <path d="M12 2v10" />
            </svg>
            <span>{pendingAction === 'on' ? 'Enviando...' : 'Ligar'}</span>
          </button>
          <button className="device-card__button device-card__button--off" type="button" 
            onClick={() => handlePowerAction('off')} disabled={pendingAction !== null} aria-label={`Desligar dispositivo ${device.id}`}
          >
            <svg className="device-card__button-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.36 6.64a9 9 0 1 1-12.72 0" />
              <path d="M12 2v10" />
            </svg>
            <span>{pendingAction === 'off' ? 'Enviando...' : 'Desligar'}</span>
          </button>
        </div>
        <button className="device-card__find-button" type="button" 
          onClick={handleFindAction} disabled={pendingAction !== null} aria-label={`Localizar dispositivo ${device.id}`}
        >
          <svg className="device-card__button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="2" />
            <path d="M12 2v3M22 12h-3M12 22v-3M2 12h3" />
          </svg>
          <span>{pendingAction === 'find' ? 'Piscando...' : 'Find'}</span>
        </button>
      </div>

      {actionMessage && (
        <p className="device-card__feedback" role="status">
          {actionMessage}
        </p>
      )}
      {actionError && (
        <p className="device-card__feedback device-card__feedback--error" role="alert">
          {actionError}
        </p>
      )}
    </article>
  )
}

export default DeviceCard
