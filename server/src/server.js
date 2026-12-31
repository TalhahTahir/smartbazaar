import dns from 'node:dns'
dns.setServers(['1.1.1.1', '8.8.8.8'])
import 'dotenv/config'
import { config } from './shared/config.js'
import { connectDB } from './shared/db.js'

import app from './app.js'

try {
    await connectDB()
    app.listen(config.port, () => {
        console.log(`Server is running on: ${config.port}`)
    })
} catch (e) {
console.error('Failed to start server: ', e)
process.exit(1)    
}