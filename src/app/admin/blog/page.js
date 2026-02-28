'use client'
import { useEffect, useState } from 'react'

export default function BlogAdmin() {
  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [file, setFile] = useState(null)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [tagline, setTagline] = useState('')
  const [paragraph, setParagraph] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/blog?page=1&limit=200', { cache: 'no-store' })
        const data = await res.json()
        if (Array.isArray(data?.items)) {
          setPosts(data.items)
        } else if (Array.isArray(data)) {
          setPosts(data)
        } else {
          setPosts([])
        }
      } catch {
        setPosts([])
      }
    }
    load()
  }, [])

  const resetForm = () => {
    setTitle('')
    setImageUrl('')
    setFile(null)
    setDate('')
    setTime('')
    setTagline('')
    setParagraph('')
    setEditingId(null)
    setError('')
  }

  const toDataUrl = (f) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
      reader.readAsDataURL(f)
    })

  const refetchPosts = async () => {
    const listRes = await fetch('/api/blog?page=1&limit=200', { cache: 'no-store' });
    const list = await listRes.json();
    setPosts(list.items || []);
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  if (!title) {
    setError('Title is required');
    return;
  }

  setLoading(true);

  try {
    let imagePath = imageUrl;

    // ✅ Upload file if selected
    if (file) {
      const formData = new FormData();
      formData.append('file', file);

      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        throw new Error(uploadData.error || 'Image upload failed');
      }

      imagePath = uploadData.imagePath; // ← correct public path
    }

    const payload = {
      title,
      image: imagePath,
      date,
      time,
      tagline,
      paragraph,
    };

    let res;

    if (editingId) {
      res = await fetch(`/api/blog/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    await refetchPosts();
    resetForm();

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  const handleEdit = (id) => {
    const item = posts.find((p) => p.id === id);
    if (!item) return;
    setEditingId(id);
    setTitle(item.title);
    setImageUrl(item.image || item.imgurl || '');
    setFile(null);
    setDate(item.date ? new Date(item.date).toISOString().split('T')[0] : '');
    setTime(item.time || '');
    setTagline(item.tagline || '');
    setParagraph(item.paragraph || item.short_desc || '');
    setError('');
  };
const handleDelete = async (id) => {
  try {
    const res = await fetch(`/api/blog/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setPosts((prev) => prev.filter((post) => post.id !== id));
    }
  } catch (error) {
    console.error("Delete error:", error);
  }
};

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: 0 }}>
          Blog Management
        </h1>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Create and manage blog posts
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '16px' }}>
            {editingId ? 'Edit Blog' : 'Add Blog'}
          </h2>
          {error && (
            <div style={{ background: '#fee', color: '#c33', borderRadius: '8px', padding: '10px', marginBottom: '12px', fontSize: '13px' }}>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                placeholder="Enter blog title"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  disabled={loading}
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  disabled={loading}
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                />
              </div>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                placeholder="Short tagline"
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Paragraph</label>
              <textarea
                value={paragraph}
                onChange={(e) => setParagraph(e.target.value)}
                disabled={loading}
                rows={6}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', resize: 'vertical' }}
                placeholder="Main content"
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Image URL</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                placeholder="e.g. /assets/imgs/news-1.jpg"
              />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '6px' }}>Or upload file</div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                disabled={loading}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="submit"
                disabled={loading}
                style={{ padding: '10px 14px', background: '#667eea', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
              >
                {editingId ? 'Save Changes' : 'Add Blog'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={loading}
                  style={{ padding: '10px 14px', background: '#f0f4ff', color: '#667eea', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#333', margin: 0 }}>Posts</h2>
            <span style={{ fontSize: '12px', color: '#999' }}>{posts.length} items</span>
          </div>
          {posts.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: '#777', fontSize: '14px' }}>
              No posts yet
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8f9fa' }}>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>ID</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Title</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Date</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Time</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Tagline</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Paragraph</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Image</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((p) => (
                    <tr key={p.id}>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{p.id}</td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{p.title}</td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{p.date || ''}</td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{p.time || ''}</td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{p.tagline || ''}</td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee', maxWidth: 300 }}>
                        {(p.paragraph ? p.paragraph : p.short_desc ? p.short_desc : '').slice(0, 160)}
                      </td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                        <img
                          src={
                            (p.image || p.imgurl)
                              ? ((p.image || p.imgurl).startsWith('/') || (p.image || p.imgurl).startsWith('http')
                                  ? (p.image || p.imgurl)
                                  : `/assets/dbimg/${p.image || p.imgurl}`)
                              : '/assets/imgs/web.webp'
                          }
                          alt={p.title}
                          style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }}
                        />
                      </td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                        <button
                          onClick={() => handleEdit(p.id)}
                          style={{ padding: '6px 10px', background: '#f0f4ff', color: '#667eea', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginRight: 8 }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          style={{ padding: '6px 10px', background: '#fee', color: '#c33', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
