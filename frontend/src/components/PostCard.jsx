import { Link } from 'react-router-dom'
import { useState } from 'react'

import VoteButton from './VoteButton'

import styles from './PostCard.module.css'

function PostCard({ post }) {
  const [upvotes, setUpvotes] =
    useState(post.upvotes)

  return (
    <div className={styles.card}>
      <div className={styles.header}>
      <span className={styles.author}>
         {post.isAnonymous
    ? 'Anonymous'
    : post.author?.username}
      </span>

        <span className={styles.category}>
          {post.category}
        </span>
      </div>

      <h2 className={styles.title}>
        {post.title}
      </h2>

      <p className={styles.body}>
        {post.body.length > 200
          ? `${post.body.slice(
              0,
              200
            )}...`
          : post.body}
      </p>

      <div className={styles.footer}>
        <VoteButton
          postId={post._id}
          upvotes={upvotes}
          onVoteUpdate={setUpvotes}
        />

        <Link
          to={`/post/${post._id}`}
          className={styles.link}
        >
          💬 Discussion (
          {post.commentCount})
        </Link>
      </div>
    </div>
  )
}

export default PostCard
