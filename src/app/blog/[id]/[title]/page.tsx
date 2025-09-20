interface BlogPostProps {
    params: { 
        id: string;
        title: string;
    }
}

export default function BlogPost({ params }: BlogPostProps) {
    return (
        <main>
            <h1>Blog Post: {params.title}</h1>
            <p>ID: {params.id}</p>
            <p>Title: {params.title}</p>
        </main>
    )
}