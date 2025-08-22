import React from 'react';

const PostCard = ({ title, author, date, excerpt, onClick }) => {
    return (
        <div className="post-card" onClick={onClick} style={styles.card}>
            <h2 style={styles.title}>{title}</h2>
            <div style={styles.meta}>
                <span style={styles.author}>{author}</span>
                <span style={styles.date}>{date}</span>
            </div>
            <p style={styles.excerpt}>{excerpt}</p>
        </div>
    );
};

const styles = {
    card: {
        border: '1px solid #eee',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '16px',
        cursor: 'pointer',
        background: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    },
    title: {
        margin: '0 0 8px 0',
        fontSize: '1.5rem',
        color: '#333',
    },
    meta: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '0.9rem',
        color: '#888',
        marginBottom: '12px',
    },
    author: {},
    date: {},
    excerpt: {
        margin: 0,
        color: '#555',
    },
};

export default PostCard;