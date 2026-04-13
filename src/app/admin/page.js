'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    portfolio: 0,
    blog: 0,
    banner: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const results = await Promise.allSettled([
  fetch('/api/banner', { credentials: "include" }).then(res => res.json()),
  fetch('/api/web_portfolio', { credentials: "include" }).then(res => res.json()),
  fetch('/api/logo', { credentials: "include" }).then(res => res.json()),
  fetch('/api/blog', { credentials: "include" }).then(res => res.json())
]);

        const [bannerResult, webPortfolioResult, logoPortfolioResult, blogResult] = results;

        const bannerCount = bannerResult.status === 'fulfilled' ? bannerResult.value.items?.length || 0 : 0;
        const webPortfolioCount = webPortfolioResult.status === 'fulfilled' ? webPortfolioResult.value.items?.length || 0 : 0;
        const logoPortfolioCount = logoPortfolioResult.status === 'fulfilled' ? logoPortfolioResult.value.items?.length || 0 : 0;
        const blogCount = blogResult.status === 'fulfilled' ? blogResult.value.total || 0 : 0;

        setStats({
          banner: bannerCount,
          portfolio: webPortfolioCount + logoPortfolioCount,
          blog: blogCount,
        });

      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [])

  const statCards = [
    {
      title: 'Portfolio',
      count: stats.portfolio,
      icon: '📬',
      color: '#667eea',
      href: '/admin/portfolio'
    },
    {
      title: 'Blog',
      count: stats.blog,
      icon: '📝',
      color: '#48bb78',
      href: '/admin/blog'
    },
    {
      title: 'Banner',
      count: stats.banner,
      icon: '📰',
      color: '#ed8936',
      href: '/admin/banner'
    },
  ]

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#333',
          marginBottom: '10px'
        }}>
          Dashboard Overview
        </h1>
        <p style={{ color: '#666', fontSize: '16px' }}>
          Welcome to the admin panel. Manage your content and enquiries.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: '#999' }}>Loading statistics...</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {statCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              style={{
                background: '#fff',
                borderRadius: '12px',
                padding: '25px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'transform 0.2s, box-shadow 0.2s',
                border: `2px solid ${card.color}20`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <span style={{ fontSize: '32px', marginRight: '15px' }}>{card.icon}</span>
                <div>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#333',
                    margin: 0
                  }}>
                    {card.title}
                  </h3>
                  <p style={{
                    fontSize: '36px',
                    fontWeight: 'bold',
                    color: card.color,
                    margin: '5px 0 0 0'
                  }}>
                    {card.count}
                  </p>
                </div>
              </div>
              <p style={{
                fontSize: '13px',
                color: '#999',
                margin: 0
              }}>
                Click to manage →
              </p>
            </Link>
          ))}
        </div>
      )}

      <div style={{
        background: '#fff',
        borderRadius: '12px',
        padding: '25px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{
          fontSize: '20px',
          fontWeight: '600',
          color: '#333',
          marginBottom: '15px'
        }}>
          Quick Actions
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px'
        }}>
          <Link
            href="/admin/blog?action=create"
            style={{
              padding: '15px',
              background: '#f0f4ff',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#667eea',
              fontWeight: '500',
              textAlign: 'center',
              border: '2px solid #667eea20'
            }}
          >
            ➕ Create New Blog
          </Link>
          <Link
            href="/admin/portfolio?action=create"
            style={{
              padding: '15px',
              background: '#fff5e6',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#ed8936',
              fontWeight: '500',
              textAlign: 'center',
              border: '2px solid #ed893620'
            }}
          >
            ➕ Create portfolio
          </Link>
          <Link
            href="/admin/banner?action=create"
            style={{
              padding: '15px',
              background: '#f5f0ff',
              borderRadius: '8px',
              textDecoration: 'none',
              color: '#9f7aea',
              fontWeight: '500',
              textAlign: 'center',
              border: '2px solid #9f7aea20'
            }}
          >
            ➕ Post New banner
          </Link>
        </div>
      </div>
    </div>
  )
}
