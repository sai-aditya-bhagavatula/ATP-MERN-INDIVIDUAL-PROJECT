import { io } from 'socket.io-client'

const URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

let socket = null

export const getSocket = () => {
  if (!socket) {
    socket = io(URL, {
      transports: ['websocket']
    })
  }

  return socket
}

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const EVENTS = {
  NEW_POST: 'post:new',
  NEW_COMMENT: 'comment:new',
  UPVOTE_UPDATE: 'upvote:update',
  JOIN_POST: 'post:join',
  LEAVE_POST: 'post:leave'
}
