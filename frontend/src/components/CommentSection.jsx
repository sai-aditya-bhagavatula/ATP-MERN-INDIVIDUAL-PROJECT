import { useEffect, useState } from 'react'

import api from '../services/api'

import CommentCard from './CommentCard'

import styles from './CommentSection.module.css'

function CommentSection({ postId }) {
  const [comments, setComments] =
    useState([])

  const [body, setBody] =
    useState('')

  const [isAnonymous,
    setIsAnonymous] =
    useState(false)

  const [loading, setLoading] =
    useState(true)

  const loadComments = async () => {
    try {
      const res = await api.get(
        `/comments/${postId}`
      )

      setComments(
        res.data.comments
      )
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadComments()
  }, [postId])

  const handleComment = async (e) => {
    e.preventDefault()

    if (!body.trim()) return

    try {
      const res = await api.post(
        `/comments/${postId}`,
        {
          body,
          isAnonymous
        }
      )

      setComments(prev => [
        ...prev,
        res.data.comment
      ])

      setBody('')
      setIsAnonymous(false)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className={styles.wrapper}>
      <h2>Replies</h2>

      <form
        onSubmit={handleComment}
        className={styles.form}
      >
        <textarea
          placeholder="Write a reply..."
          value={body}
          onChange={(e) =>
            setBody(e.target.value)
          }
        />

        <label>
          <input
            type="checkbox"
            checked={isAnonymous}
            onChange={(e) =>
              setIsAnonymous(
                e.target.checked
              )
            }
          />

          Reply Anonymously
        </label>

        <button type="submit">
          Post Reply
        </button>
      </form>

      {loading ? (
        <h3>Loading comments...</h3>
      ) : comments.length === 0 ? (
        <h3>No replies yet.</h3>
      ) : (
        comments.map(comment => (
          <CommentCard
            key={comment._id}
            comment={comment}
          />
        ))
      )}
    </div>
  )
}

export default CommentSection
