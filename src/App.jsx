import { useEffect, useState } from 'react'
import './App.css'
import DeviceList from './components/DeviceList.jsx'
import { getDevices } from './services/deviceService.js'

function App() {
  const [devices, setDevices] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  function refreshDevices() {
    setRefreshKey((key) => key + 1)
  }

  useEffect(() => {
    const controller = new AbortController()

    async function loadDevices() {
      setIsLoading(true)
      setError('')

      try {
        const data = await getDevices(controller.signal)
        setDevices(data)
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadDevices()

    return () => controller.abort()
  }, [refreshKey])

  return (
    <main className="devices-page">
      <section className="devices-panel" aria-labelledby="page-title">
        <header className="devices-header">
          <div>
            <p className="eyebrow">INTERLOCK</p>
            <h1 id="page-title">Dispositivos</h1>
            <p className="subtitle">Dados recebidos da API de dispositivos.</p>
          </div>
          <button className="refresh-button" type="button" onClick={refreshDevices} disabled={isLoading}>
            Atualizar
          </button>
        </header>

        {isLoading && <p className="status-message">Carregando dispositivos...</p>}

        {error && (
          <div className="error-message" role="alert">
            <p>Não foi possível carregar os dispositivos.</p>
            <p>{error}</p>
          </div>
        )}

        {!isLoading && !error && (
          <DeviceList devices={devices} onActionComplete={refreshDevices} />
        )}
      </section>
    </main>
  )
}

export default App
