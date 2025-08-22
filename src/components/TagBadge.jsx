import React from 'react';

const badgeStyles = {
    display: 'inline-block',
    padding: '0.25em 0.75em',
    borderRadius: '12px',
    backgroundColor: '#f3f4f6',
    color: '#374151',
    fontSize: '0.875rem',
    fontWeight: 500,
    marginRight: '0.5em',
    marginBottom: '0.5em',
};

function TagBadge({ tag }) {
    if (!tag) return null;
    return <span style={badgeStyles}>{tag}</span>;
}

export default TagBadge;