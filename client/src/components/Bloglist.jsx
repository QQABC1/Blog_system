import blogPosts from '../data/blogpost.json';

const BlogList = () => {
    return (
        <div className="p-8 space-y-8">
            {blogPosts.map(post => (
                <div key={post.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow max-w-2xl mx-auto">
                    {post.imageUrl && (
                        <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-48 h-32 object-cover mb-4 rounded-md"
                        />
                    )}
                    <h2 className="text-2xl font-bold text-gray-800">{post.title}</h2>
                    <p className="mt-2 text-gray-600">{post.summary}</p>
                </div>
            ))}
        </div>
    );
};

export default BlogList;