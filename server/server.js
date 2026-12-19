const express = require('express')
const cors = require('cors')
require('dotenv').config()
const mongoose = require('mongoose')

const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}))

app.use(express.json())

const taskRoutes = require('./routes/taskRoutes')
app.use('/api/tasks', taskRoutes)

app.get('/api/health', (req, res) => {
  res.json({ message: 'TaskNest API is running!' })
})

const PORT = process.env.PORT || 5000
const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully!')

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
  })