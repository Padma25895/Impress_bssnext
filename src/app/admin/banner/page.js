'use client'
import { useEffect, useState } from 'react'

export default function BannerAdmin() {
  const [banners, setBanners] = useState([])
  const [title, setTitle] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [file, setFile] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const res = await fetch('/api/banner');
        const data = await res.json();
        if (Array.isArray(data.items)) {
          setBanners(data.items);
        }
      } catch (err) {
        setError('Failed to load banners.');
      }
    };
    loadBanners();
  }, []);

  const refetchBanners = async () => {
    const res = await fetch('/api/banner');
    const data = await res.json();
    if (Array.isArray(data.items)) {
      setBanners(data.items);
    }
  };

  const resetForm = () => {
    setTitle('')
    setImageUrl('')
    setFile(null)
    setEditingId(null)
    setError('')
  }

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  // if (!title) {
  //   setError('Title is required');
  //   return;
  // }

  setLoading(true);

  try {
    let imagePath = imageUrl;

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

      imagePath = uploadData.imagePath;
    }

    const payload = {
      title,
      image: imagePath,
    };

    let res;

    if (editingId) {
      res = await fetch(`/api/banner/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      res = await fetch('/api/banner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    const data = await res.json();
    if (!res.ok) throw new Error(data.message);

    await refetchBanners();
    resetForm();

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  const handleEdit = (id) => {
    const item = banners.find((b) => b.id === id);
    if (!item) return;
    setEditingId(id);
    setTitle(item.title);
    setImageUrl(item.image || '');
    setFile(null);
    setError('');
  };

const handleDelete = async (id) => {
  try {
    const res = await fetch(`/api/banner/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setBanners((prev) => prev.filter((banner) => banner.id !== id));
    }
  } catch (error) {
    console.error("Delete error:", error);
  }
};

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: 0 }}>
          Banner Management
        </h1>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Add, edit, and delete homepage banners
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '24px' }}>
        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '16px' }}>
            {editingId ? 'Edit Banner' : 'Add Banner'}
          </h2>
          {error && (
            <div style={{ background: '#fee', color: '#c33', borderRadius: '8px', padding: '10px', marginBottom: '12px', fontSize: '13px' }}>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Heading</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                placeholder="Enter banner heading"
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
                placeholder="e.g. /assets/imgs/web.webp or https://..."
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
                {editingId ? 'Save Changes' : 'Add Banner'}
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
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#333', margin: 0 }}>Banners</h2>
            <span style={{ fontSize: '12px', color: '#999' }}>{banners.length} items</span>
          </div>
          {banners.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: '#777', fontSize: '14px' }}>
              No banners yet
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8f9fa' }}>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>ID</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Title</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Image</th>
                    <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {banners.map((b) => (
                    <tr key={b.id}>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{b.id}</td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{b.title}</td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                        <img
                          src={
                            (b.image)
                              ? ((b.image).startsWith('/') || (b.image).startsWith('http')
                                  ? (b.image)
                                  : `/assets/dbimg/${b.image}`)
                              : '/assets/imgs/web.webp'
                          }
                          alt={b.title}
                          style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }}
                        />
                      </td>
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                        <button
                          onClick={() => handleEdit(b.id)}
                          style={{ padding: '6px 10px', background: '#f0f4ff', color: '#667eea', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginRight: 8 }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(b.id)}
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
