import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import api from '../services/api'

import Navbar from '../components/Navbar'
import CommentSection from '../components/CommentSection'
import CrisisPanel from '../components/CrisisPanel'

import styles from './PostPage.module.css'

function PostPage() {
  const { id } = useParams()

  const [post, setPost] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  const loadPost = async () => {
    try {
      const res = await api.get(
        `/posts/${id}`
      )

      setPost(res.data.post)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPost()
  }, [id])

  if (loading) {
    return (
      <>
        <Navbar />
        <h2
          style={{
            padding: '30px'
          }}
        >
          Loading...
        </h2>
      </>
    )
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <h2
          style={{
            padding: '30px'
          }}
        >
          Post not found
        </h2>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <div className={styles.layout}>
        <div>
          <div className={styles.post}>
          <div className={styles.top}>
            <span>
    {post.isAnonymous
      ? 'Anonymous'
      : post.author?.username}
            </span>

            <span>
               {post.category}
            </span>
          </div>

            <h1>
              {post.title}
            </h1>

            <p>
              {post.body}
            </p>

            <div className={styles.stats}>
              ❤️ {post.upvotes}
              {'  '}
              •
              {'  '}
              💬 {post.commentCount}
            </div>
          </div>

          <CommentSection
            postId={id}
          />
        </div>

        <div>
          <CrisisPanel />
        </div>
      </div>
    </>
  )
}

export default PostPage
