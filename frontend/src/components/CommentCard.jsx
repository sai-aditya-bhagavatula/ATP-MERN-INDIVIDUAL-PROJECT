import { useState } from 'react'
import api from '../services/api'

import styles from './CommentCard.module.css'

function CommentCard({ comment }) {
  const [upvotes, setUpvotes] =
    useState(comment.upvotes)

  const handleUpvote = async () => {
    try {
      const res = await api.post(
        `/comments/${comment._id}/upvote`
      )

      setUpvotes(res.data.upvotes)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.author}>
        {comment.isAnonymous
  ? 'Anonymous'
  : comment.author?.username}
        </span>  
        <span className={styles.date}>
          {new Date(
            comment.createdAt
          ).toLocaleString()}
        </span>
      </div>

      <p className={styles.body}>
        {comment.body}
      </p>

      <button
        onClick={handleUpvote}
        className={styles.vote}
      >
        ❤️ Support ({upvotes})
      </button>
    </div>
  )
}

export default CommentCard
