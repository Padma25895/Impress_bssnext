'use client'
import { useEffect, useState } from 'react'

export default function PortfolioAdmin() {
  const [logoItems, setLogoItems] = useState([])
  const [webItems, setWebItems] = useState([])
  const [category, setCategory] = useState('logo')
  const [title, setTitle] = useState('')
  const [imgurl, setImgurl] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [file, setFile] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadLogoItems = async () => {
      try {
        const res = await fetch('/api/logo');
        const data = await res.json();
        if (Array.isArray(data.items)) {
          setLogoItems(data.items);
        }
      } catch (err) {
        setError('Failed to load logo items.');
      }
    };
    const loadWebItems = async () => {
      try {
        const res = await fetch('/api/web_portfolio');
        const data = await res.json();
        if (Array.isArray(data.items)) {
          setWebItems(data.items);
        }
      } catch (err) {
        setError('Failed to load web items.');
      }
    };
    loadLogoItems();
    loadWebItems();
  }, [])

  const refetchItems = async () => {
    if (category === 'logo') {
      const res = await fetch('/api/logo');
      const data = await res.json();
      if (Array.isArray(data.items)) {
        setLogoItems(data.items);
      }
    } else {
      const res = await fetch('/api/web_portfolio');
      const data = await res.json();
      if (Array.isArray(data.items)) {
        setWebItems(data.items);
      }
    }
  };

  const resetForm = () => {
    setCategory('logo')
    setTitle('')
    setImgurl('')
    setImageUrl('')
    setFile(null)
    setEditingId(null)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('imgurl', imgurl);
    if (file) {
      formData.append('file', file);
    } else if (imageUrl) {
      formData.append('image', imageUrl);
    }

    try {
      const apiPath = category === 'logo' ? '/api/logo' : '/api/web_portfolio';
      let res;

      if (editingId) {
        res = await fetch(`${apiPath}/${editingId}`, {
          method: 'PUT',
          body: formData,
        });
      } else {
        res = await fetch(apiPath, {
          method: 'POST',
          body: formData,
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      await refetchItems();
      resetForm();

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (id, type) => {
    const items = type === 'logo' ? logoItems : webItems;
    const item = items.find((i) => i.id === id);
    if (!item) return;
    setEditingId(id);
    setCategory(type);
    setTitle(item.title);
    setImgurl(item.imgurl);
    setImageUrl(item.image || '');
    setFile(null);
    setError('');
  };

  const handleDelete = async (id, type) => {
    const apiPath = type === 'logo' ? '/api/logo' : '/api/web_portfolio';
    try {
      const res = await fetch(`${apiPath}/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        if (type === 'logo') {
          setLogoItems((prev) => prev.filter((item) => item.id !== id));
        } else {
          setWebItems((prev) => prev.filter((item) => item.id !== id));
        }
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: 0 }}>
          Portfolio Management
        </h1>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Add logo design and website design images with titles
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '420px', gap: '24px' }}>
        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '16px' }}>
            {editingId ? 'Edit Item' : 'Add Item'}
          </h2>
          {error && (
            <div style={{ background: '#fee', color: '#c33', borderRadius: '8px', padding: '10px', marginBottom: '12px', fontSize: '13px' }}>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
              >
                <option value="logo">Logo Design</option>
                <option value="website">Website Design</option>
              </select>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                placeholder="Enter title"
              />
            </div>
            {category === 'website' && (
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Image URL</label>
                <input
                  type="text"
                  value={imgurl}
                  onChange={(e) => setImgurl(e.target.value)}
                  disabled={loading}
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                  placeholder="Enter image URL"
                />
              </div>
            )}
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '13px', color: '#333', marginBottom: '6px' }}>Image</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                disabled={loading}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
                placeholder="e.g. /assets/imgs/logo1.png"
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
                {editingId ? 'Save Changes' : 'Add Item'}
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

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#333', margin: 0 }}>Logo Design</h2>
              <span style={{ fontSize: '12px', color: '#999' }}>{logoItems.length} items</span>
            </div>
            {logoItems.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#777', fontSize: '14px' }}>
                No logo items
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
                    {logoItems.map((i) => (
                      <tr key={i.id}>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{i.id}</td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{i.title}</td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                          <img
                            src={
                              (i.image)
                                ? ((i.image).startsWith('/') || (i.image).startsWith('http')
                                    ? (i.image)
                                    : `/assets/dbimg/logo/${i.image}`)
                                : '/assets/imgs/web.webp'
                            }
                            alt={i.title}
                            style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }}
                          />
                        </td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                          <button
                            onClick={() => handleEdit(i.id, 'logo')}
                            style={{ padding: '6px 10px', background: '#f0f4ff', color: '#667eea', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginRight: 8 }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(i.id, 'logo')}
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

          <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#333', margin: 0 }}>Website Design</h2>
              <span style={{ fontSize: '12px', color: '#999' }}>{webItems.length} items</span>
            </div>
            {webItems.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#777', fontSize: '14px' }}>
                No website items
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#f8f9fa' }}>
                      <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>ID</th>
                      <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Title</th>
                      <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Image URL</th>
                      <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Image</th>
                      <th style={{ textAlign: 'left', padding: '10px', borderBottom: '1px solid #eee' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {webItems.map((i) => (
                      <tr key={i.id}>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{i.id}</td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{i.title}</td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{i.imgurl}</td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                          <img
                            src={
                              (i.image)
                                ? ((i.image).startsWith('/') || (i.image).startsWith('http')
                                    ? (i.image)
                                    : `/assets/dbimg/portfolio/${i.image}`)
                                : '/assets/imgs/web.webp'
                            }
                            alt={i.title}
                            style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }}
                          />
                        </td>
                        <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                          <button
                            onClick={() => handleEdit(i.id, 'website')}
                            style={{ padding: '6px 10px', background: '#f0f4ff', color: '#667eea', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginRight: 8 }}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(i.id, 'website')}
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
    </div>
  )
}
