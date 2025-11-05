import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import { generateQRCode } from "./services/QRCodeService.js"


const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
})

io.on('connection', (socket) => {
  console.log('user connected')
  socket.on('join-room', (roomId, userId) => {
    socket.join(roomId)
    socket.to(roomId).emit('user-connected', userId)

    console.log(roomId, userId)
  })

  socket.on('start', (roomId) => {
    socket.to(roomId).emit('start')

    console.log('start', roomId)
  })
})

app.get('/aaa', async (req, res) => {

  const qrcode = await generateQRCode('teste')
  res.send(qrcode)
})

httpServer.listen(3000, () => {
  console.log('Server is running on port 3000')
})