import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import api from '../services/api'

import Navbar from '../components/Navbar'
import AnonToggle from '../components/AnonToggle'

import styles from './NewPostPage.module.css'

function NewPostPage() {
  const navigate = useNavigate()

  const [title, setTitle] =
    useState('')

  const [body, setBody] =
    useState('')

  const [category, setCategory] =
    useState('general')

  const [isAnonymous, setIsAnonymous] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError('')

    try {
      const res = await api.post(
        '/posts',
        {
          title,
          body,
          category,
          isAnonymous
        }
      )

      navigate(
        `/post/${res.data.post._id}`
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to create post.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <div className={styles.container}>
        <form
          className={styles.card}
          onSubmit={handleSubmit}
        >
          <h1>
            Share Your Thoughts
          </h1>

          <p className={styles.subtitle}>
            This is a supportive community.
            Be respectful and honest.
          </p>

          {error && (
            <div className={styles.error}>
              {error}
            </div>
          )}

          <label>
            Title
          </label>

          <input
            type="text"
            placeholder="Enter post title..."
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            required
          />

          <label>
            Category
          </label>

          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
          >
            <option value="anxiety">
              Anxiety
            </option>

            <option value="depression">
              Depression
            </option>

            <option value="grief">
              Grief
            </option>

            <option value="relationships">
              Relationships
            </option>

            <option value="stress">
              Stress
            </option>

            <option value="general">
              General
            </option>

            <option value="crisis">
              Crisis
            </option>
          </select>

          <label>
            Your Post
          </label>

          <textarea
            rows="10"
            placeholder="Write your thoughts here..."
            value={body}
            onChange={(e) =>
              setBody(e.target.value)
            }
            required
          />

          <AnonToggle
            checked={isAnonymous}
            onChange={
              setIsAnonymous
            }
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Publishing...'
              : 'Publish Post'}
          </button>
        </form>
      </div>
    </>
  )
}

export default NewPostPage
