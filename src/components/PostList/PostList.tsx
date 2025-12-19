import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deletePost } from '../../services/postService';
import { Post } from '../../types/post';
import css from './PostList.module.css';

interface PostListProps {
  posts: Post[];
  toggleModal: () => void;
  toggleEditPost: (post: Post) => void;
}

function PostList({ posts, toggleModal, toggleEditPost }: PostListProps) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] }); 
      alert('Post deleted successfully!');
    },
  });

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      mutation.mutate(id);
    }
  };

  if (posts.length === 0) {
    return <p>No posts found.</p>;
  }

  return (
    <ul className={css.list}>
      {posts.map((post) => (
        <li key={post.id} className={css.listItem}>
          <h3 className={css.title}>{post.title}</h3>
          <p className={css.content}>{post.body}</p>
          <div className={css.footer}>
            <button
              onClick={() => {
                toggleEditPost(post);
                toggleModal();
              }}
              className={css.edit}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(post.id)}
              className={css.delete}
              disabled={mutation.isPending}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default PostList;