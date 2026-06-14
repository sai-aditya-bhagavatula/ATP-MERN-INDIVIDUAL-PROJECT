import { useEffect, useState } from 'react'

import api from '../services/api'

import Navbar from '../components/Navbar'
import CrisisPanel from '../components/CrisisPanel'
import PostCard from '../components/PostCard'

import styles from './HomePage.module.css'

function HomePage() {
  const [posts, setPosts] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [category, setCategory] =
    useState('')

  const loadPosts = async () => {
    try {
      let url = '/posts'

      if (category) {
        url += `?category=${category}`
      }

      const res = await api.get(url)

      setPosts(res.data.posts)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [category])

  return (
    <>
      <Navbar />

      <div className={styles.container}>
        <div className={styles.feed}>
          <div className={styles.filterBar}>
            <select
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value
                )
              }
            >
              <option value="">
                All Categories
              </option>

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
          </div>

          {loading ? (
            <h2>Loading Posts...</h2>
          ) : posts.length === 0 ? (
            <h2>No posts found.</h2>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
              />
            ))
          )}
        </div>

        <div className={styles.sidebar}>
          <CrisisPanel />
        </div>
      </div>
    </>
  )
}

export default HomePage
