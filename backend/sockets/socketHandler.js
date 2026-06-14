// socketHandler.js
// Handles real-time events: new posts, new comments, upvote updates
 
export const EVENTS = {
    NEW_POST:       'post:new',
    NEW_COMMENT:    'comment:new',
    UPVOTE_UPDATE:  'upvote:update',
    JOIN_POST:      'post:join',
    LEAVE_POST:     'post:leave',
  }
   
  export default function socketHandler(io) {
    io.on('connection', (socket) => {
      console.log(`Socket connected: ${socket.id}`)
   
      // User joins a post's "room" to receive real-time comments
      socket.on(EVENTS.JOIN_POST, ({ postId }) => {
        socket.join(`post:${postId}`)
      })
   
      // User leaves a post room
      socket.on(EVENTS.LEAVE_POST, ({ postId }) => {
        socket.leave(`post:${postId}`)
      })
   
      socket.on('disconnect', () => {
        console.log(`Socket disconnected: ${socket.id}`)
      })
    })
  }
   
  // Helper: broadcast a new post to all connected clients
  export const broadcastNewPost = (io, post) => {
    io.emit(EVENTS.NEW_POST, { post })
  }
   
  // Helper: broadcast a new comment to everyone viewing that post
  export const broadcastNewComment = (io, postId, comment) => {
    io.to(`post:${postId}`).emit(EVENTS.NEW_COMMENT, { comment })
  }
   
  // Helper: broadcast upvote update
  export const broadcastUpvote = (io, type, id, upvotes) => {
    io.emit(EVENTS.UPVOTE_UPDATE, { type, id, upvotes })
  }