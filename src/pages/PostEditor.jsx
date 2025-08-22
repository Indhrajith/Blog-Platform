import React, { useState } from 'react';

const PostEditor = ({ initialTitle = '', initialContent = '', onSave }) => {
    const [title, setTitle] = useState(initialTitle);
    const [content, setContent] = useState(initialContent);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSave) {
            onSave({ title, content });
        }
    };

    return (
        <div className="post-editor">
            <h2>{initialTitle ? 'Edit Post' : 'New Post'}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="post-title">Title</label>
                    <input
                        id="post-title"
                        type="text"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="post-content">Content</label>
                    <textarea
                        id="post-content"
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        rows={10}
                        required
                    />
                </div>
                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default PostEditor;