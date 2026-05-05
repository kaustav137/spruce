import { initDb } from './db'
import app from './app'

initDb().then(() => {
  app.listen(3001, () => console.log('Server running on http://localhost:3001'))
})
