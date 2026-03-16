import StyleSheet from "./Posts.module.css"
import { useParams } from "react-router-dom"
import { useFetchDocument } from "../../hooks/useFetchDocument"

const Posts = () => {
    const { id } = useParams()
    const { document: post, loading, error } = useFetchDocument("posts", id)

  return (
    <div className={StyleSheet.post_container}>
        {loading && <p>Carregando...</p>}
        {post && (
            <>
                <h1>{post.title}</h1>
                <img src={post.image} alt={post.title} />
                <p>{post.body}</p>
                <h3>Tags:</h3>
                {post.tags.map((tag) => (
                    <p key={tag}>
                        <span>#</span>
                        {tag}</p>
                ))}
            </>
        )}
    </div>
  )
}

export default Posts