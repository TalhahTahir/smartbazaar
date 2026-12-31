import dns from 'node:dns'
dns.setServers(['1.1.1.1', '8.8.8.8'])
import 'dotenv/config'
import { config } from './shared/config.js'
import { connectDB, disconnectDB } from './shared/db.js'

import app from './app.js'

const PORT = process.env.PORT || 5000

await connectDB()
await disconnectDB()

app.listen(PORT, () => {
    console.log(`Server is running on: ${PORT}`)
})