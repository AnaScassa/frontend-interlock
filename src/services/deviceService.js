const DEVICES_ENDPOINT = '/api/devices/'
const FIND_DURATION_MS = 10_000

export async function getDevices(signal) {
  const response = await fetch(DEVICES_ENDPOINT, { signal })

  if (!response.ok) {
    throw new Error(`A API respondeu com status ${response.status}.`)
  }

  const data = await response.json()

  if (!data || !Array.isArray(data.results)) {
    throw new Error('A resposta da API não contém uma lista válida em "results".')
  }

  return data.results
}

async function postDeviceCommand(deviceId, command, actionLabel) {
  if (!deviceId) {
    throw new Error('ID do dispositivo inválido.')
  }

  const endpoint = `${DEVICES_ENDPOINT}${encodeURIComponent(deviceId)}/${command}/`
  const response = await fetch(endpoint, { method: 'POST' })

  if (!response.ok) {
    throw new Error(`Não foi possível ${actionLabel} o dispositivo. A API respondeu com status ${response.status}.`)
  }
}

export async function setDevicePower(deviceId, action) {
  if (!['on', 'off'].includes(action)) {
    throw new Error('Ação de energia inválida.')
  }

  const actionLabel = action === 'on' ? 'ligar' : 'desligar'
  return postDeviceCommand(deviceId, action, actionLabel)
}

export async function findDevice(deviceId, wasOn) {
  if (typeof wasOn !== 'boolean') {
    throw new Error('Não foi possível determinar o estado anterior do dispositivo.')
  }

  const restoreAt = Date.now() + FIND_DURATION_MS
  await postDeviceCommand(deviceId, 'find', 'localizar')

  const remainingTime = Math.max(0, restoreAt - Date.now())
  if (remainingTime > 0) {
    await new Promise((resolve) => setTimeout(resolve, remainingTime))
  }

  return setDevicePower(deviceId, wasOn ? 'on' : 'off')
}
