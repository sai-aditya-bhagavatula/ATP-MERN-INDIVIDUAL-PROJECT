import api from '../services/api'
import styles from './VoteButton.module.css'

function VoteButton({
  postId,
  upvotes,
  onVoteUpdate
}) {
  const handleVote = async () => {
    try {
      const res = await api.post(
        `/posts/${postId}/upvote`
      )

      onVoteUpdate(
        res.data.upvotes
      )
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <button
      className={styles.voteBtn}
      onClick={handleVote}
    >
      ❤️ Support ({upvotes})
    </button>
  )
}

export default VoteButton
