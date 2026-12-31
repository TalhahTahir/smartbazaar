const mongoUri = process.env.MONGODB_URI?.trim()

if (!mongoUri) {
    throw new Error('Missing required environment variable: MONGODB_URI')
}

if (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://')) {
    throw new Error('MONGODB_URI must start with mongodb:// or mongodb+srv://')
}

export const config = {
    mongoUri,
    port: process.env.PORT,
    nodeEnv: process.env.NODE_ENV
}