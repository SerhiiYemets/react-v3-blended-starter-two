import axios from 'axios';
import { Post } from '../types/post';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

interface GetPostsParams {
    q?: string;
    page?: number;
    limit?: number;
}

export const getPosts = async ({ q = '', page = 1, limit = 10 }: GetPostsParams) => {
    const params: any = { _page: page, _limit: limit };
    if (q) params.q = q;
    const response = await axios.get<Post[]>(API_URL, { params });
    return {
        posts: response.data,
        total: parseInt(response.headers['x-total-count'], 10),
    };
};

export const createPost = async (post: Omit<Post, 'id'>) => {
    const response = await axios.post<Post>(API_URL, post);
    return response.data;
};

export const editPost = async (post: Post) => {
    const response = await axios.patch<Post>(`${API_URL}/${post.id}`, post);
    return response.data;
};

export const deletePost = async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
};