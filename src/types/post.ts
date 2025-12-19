export interface Post {
    id: number;
    title: string;
    body: string;
    useId?: number;
}

export interface PostsResponse {
    posts: Post[];
    total: number;
}