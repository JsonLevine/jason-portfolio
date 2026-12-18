import { useEffect } from 'react'

// Cerberus is a separate app (the cerberus-app repo) whose built files live in
// public/cerberus/, so Render serves it at /cerberus/ directly. This route only
// catches /cerberus without the trailing slash, which would otherwise hit the
// 404 page, and sends the browser on to the app.
function Cerberus() {
  useEffect(() => {
    window.location.replace('/cerberus/')
  }, [])

  return null
}

export default Cerberus
