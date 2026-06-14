import mongoose from 'mongoose'
 
const commentSchema = new mongoose.Schema({
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // If true, show "Anonymous" instead of username
  isAnonymous: {
    type: Boolean,
    default: false
  },
  body: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  upvotes: {
    type: Number,
    default: 0
  },
  upvotedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
})
 
export default mongoose.model('Comment', commentSchema)
