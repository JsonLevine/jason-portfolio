import { useEffect } from 'react'

// The recipe book is a separate app (the recipe-book repo) whose built files
// live in public/eats/, so Render serves it at /eats/ directly. This route only
// catches /eats without the trailing slash, which would otherwise hit the
// 404 page, and sends the browser on to the app.
function Eats() {
  useEffect(() => {
    window.location.replace('/eats/')
  }, [])

  return null
}

export default Eats
