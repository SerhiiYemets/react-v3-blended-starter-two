import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPosts } from '../../services/postService';
import PostList from '../../components/PostList/PostList';
import Pagination from '../../components/Pagination/Pagination';
import SearchBox from '../../components/SearchBox/SearchBox';
import Modal from '../../components/Modal/Modal';
import CreatePostForm from '../../components/CreatePostForm/CreatePostForm';
import EditPostForm from '../../components/EditPostForm/EditPostForm';
import { Post, PostsResponse } from '../../types/post';
import css from './App.module.css';


function useDebounce(value: string, delay: number): string {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreatePost, setIsCreatePost] = useState(false);
  const [isEditPost, setIsEditPost] = useState(false);
  const [editedPost, setEditedPost] = useState<Post | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Сброс страницы при изменении поиска
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchQuery]);

  // Явно указываем тип возвращаемого data → красное подсвечивание исчезает
  const { data, isLoading } = useQuery<PostsResponse>({
    queryKey: ['posts', debouncedSearchQuery, currentPage],
    queryFn: () =>
      getPosts({ q: debouncedSearchQuery, page: currentPage, limit: 8 }),
    keepPreviousData: true,
    placeholderData: { posts: [], total: 0 },
  });

  const posts = data?.posts || [];
  const total = data?.total || 0;
  // Исправлено: делим на limit (8), а не на 10
  const totalPages = Math.ceil(total / 8);

  const handleCreateClick = () => {
    setIsModalOpen(true);
    setIsCreatePost(true);
    setIsEditPost(false);
    setEditedPost(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditedPost(null);
  };

  return (
    <div className={css.app}>
      {/* Верхний блок управления: поиск слева, пагінація по центру, кнопка справа */}
      <div className={css.toolbar}>
        <SearchBox value={searchQuery} onSearch={setSearchQuery} />

        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}

        <button onClick={handleCreateClick} className={css.button}>
          Create post
        </button>
      </div>

      {/* Список постов */}
      <PostList
        posts={posts}
        toggleModal={() => setIsModalOpen(true)}
        toggleEditPost={(post) => {
          setEditedPost(post);
          setIsEditPost(true);
          setIsCreatePost(false);
        }}
      />

      {/* Модальное окно */}
      {isModalOpen && (
        <Modal onClose={handleCloseModal}>
          {isCreatePost && <CreatePostForm onClose={handleCloseModal} />}
          {isEditPost && editedPost && (
            <EditPostForm post={editedPost} onClose={handleCloseModal} />
          )}
        </Modal>
      )}
    </div>
  );
}

export default App;
