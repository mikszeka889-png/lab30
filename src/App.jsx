import { useMemo, useState, useEffect } from 'react'
import './App.css'
import { db, firebaseInitError } from './firebase'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'

function weatherCodeToText(code) {
  if (code === 0) return 'Ясно'
  if (code === 1 || code === 2 || code === 3) return 'Переменная облачность'
  if (code === 45 || code === 48) return 'Туман'
  if (code === 51 || code === 53 || code === 55) return 'Морось'
  if (code === 61 || code === 63 || code === 65) return 'Дождь'
  if (code === 66 || code === 67) return 'Ледяной дождь'
  if (code === 71 || code === 73 || code === 75) return 'Снег'
  if (code === 77) return 'Снежные зерна'
  if (code === 80 || code === 81 || code === 82) return 'Ливень'
  if (code === 85 || code === 86) return 'Снегопад'
  if (code === 95) return 'Гроза'
  if (code === 96 || code === 99) return 'Гроза с градом'
  return `Код погоды: ${code}`
}

async function geocodeCity(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city,
  )}&count=1&language=ru&format=json`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Ошибка геокодинга')
  const data = await res.json()
  const first = data?.results?.[0]
  if (!first) return null
  return {
    name: first.name,
    country: first.country,
    admin1: first.admin1,
    latitude: first.latitude,
    longitude: first.longitude,
  }
}

async function fetchCurrentWeather({ latitude, longitude }) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Ошибка запроса погоды')
  const data = await res.json()
  return {
    temperature: data?.current?.temperature_2m,
    wind: data?.current?.wind_speed_10m,
    weatherCode: data?.current?.weather_code,
    time: data?.current?.time,
  }
}

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [query, setQuery] = useState('Минск')
  const [place, setPlace] = useState(null)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [firebaseStatus, setFirebaseStatus] = useState('')
  const [firebaseLoading, setFirebaseLoading] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  const placeTitle = useMemo(() => {
    if (!place) return ''
    const parts = [place.name]
    if (place.admin1) parts.push(place.admin1)
    if (place.country) parts.push(place.country)
    return parts.join(', ')
  }, [place])

  async function onSearch(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    setWeather(null)
    setPlace(null)
    try {
      const p = await geocodeCity(query.trim())
      if (!p) {
        setError('Город не найден')
        return
      }
      setPlace(p)
      const w = await fetchCurrentWeather(p)
      setWeather(w)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Неизвестная ошибка')
    } finally {
      setLoading(false)
    }
  }

  async function onCheckFirebase() {
    setFirebaseStatus('')
    setFirebaseLoading(true)
    try {
      if (firebaseInitError || !db) {
        throw new Error(firebaseInitError || 'Firebase is not initialized')
      }
      await setDoc(
        doc(db, 'lab30', 'ping'),
        {
          at: serverTimestamp(),
          source: 'react-weather-app',
        },
        { merge: true },
      )
      setFirebaseStatus('Firebase: OK (Firestore запись выполнена)')
    } catch (err) {
      setFirebaseStatus(
        `Firebase: ERROR (${err instanceof Error ? err.message : 'unknown'})`,
      )
    } finally {
      setFirebaseLoading(false)
    }
  }

  return (
    <div className="app">
      {isLoading ? (
        <div className="splash-screen">
          <div className="splash-content">
            <div className="splash-icon">🌤️</div>
            <h1 className="splash-title">Прогноз погоды</h1>
            <p className="splash-subtitle">Лабораторная работа №31</p>
            <div className="splash-loader"></div>
          </div>
        </div>
      ) : (
        <>
          <header className="topbar">
            <div className="brand">
              <div className="brandTitle">Прогноз погоды</div>
              <div className="brandSubtitle">Лаба 31 · React + Firebase + PWA</div>
            </div>
          </header>

          <main className="content">
            <section className="card">
              <form className="search" onSubmit={onSearch}>
                <label className="field">
                  <span className="label">Город</span>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Например: Москва"
                    inputMode="text"
                    autoComplete="off"
                  />
                </label>

                <button type="submit" disabled={loading || !query.trim()}>
                  {loading ? 'Загрузка…' : 'Показать'}
                </button>
              </form>

              {error ? <div className="alert">{error}</div> : null}

              {place && weather ? (
                <div className="result">
                  <div className="place">{placeTitle}</div>
                  <div className="grid">
                    <div className="metric">
                      <div className="metricValue">
                        {Math.round(weather.temperature)}°C
                      </div>
                      <div className="metricLabel">Температура</div>
                    </div>
                    <div className="metric">
                      <div className="metricValue">
                        {weatherCodeToText(weather.weatherCode)}
                      </div>
                      <div className="metricLabel">Состояние</div>
                    </div>
                    <div className="metric">
                      <div className="metricValue">{Math.round(weather.wind)} м/с</div>
                      <div className="metricLabel">Ветер</div>
                    </div>
                    <div className="metric">
                      <div className="metricValue">
                        {weather.time ? new Date(weather.time).toLocaleString() : '—'}
                      </div>
                      <div className="metricLabel">Время</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="hint">
                  Введи город и нажми «Показать». Данные берутся с Open‑Meteo.
                </div>
              )}
            </section>

            <section className="card">
              <div className="sectionTitle">Firebase</div>
              <div className="sectionText">
                Нажми кнопку, чтобы проверить подключение: будет выполнена запись в
                Firestore.
              </div>
              {firebaseInitError ? (
                <div className="alert">
                  Firebase не настроен: {firebaseInitError}. Заполни .env и перезапусти dev
                  server.
                </div>
              ) : null}
              <div className="actions">
                <button type="button" onClick={onCheckFirebase} disabled={firebaseLoading}>
                  {firebaseLoading ? 'Проверяю…' : 'Проверить Firebase'}
                </button>
              </div>
              {firebaseStatus ? <div className="status">{firebaseStatus}</div> : null}
            </section>
          </main>
        </>
      )}
    </div>
  )
}

export default App
