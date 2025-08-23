// src/pages/Blog.jsx
import React, { useState } from 'react';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const blogCategories = ['all', 'energy', 'waste', 'training', 'news', 'community'];

  const blogPosts = [
    {
      id: 1,
      title: "How Solar Energy is Transforming Rural Communities",
      excerpt: "Discover how our solar initiative is bringing power to off-grid communities while creating economic opportunities.",
      category: "energy",
      date: "May 15, 2023",
      author: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 2,
      title: "Waste to Wealth: Innovative Recycling Programs",
      excerpt: "Learn about our community-led recycling initiatives that turn waste into economic opportunities.",
      category: "waste",
      date: "April 28, 2023",
      author: "Chukwuma Okoro",
      image: "https://images.unsplash.com/photo-1587334274527-ba54f0b5a357?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 3,
      title: "Green Skills Training: Empowering Youth for Sustainable Futures",
      excerpt: "How our training programs are preparing the next generation for careers in the green economy.",
      category: "training",
      date: "April 10, 2023",
      author: "Naledi Moloi",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 4,
      title: "EcoTrack Africa Partners with Local Government on Sustainability Initiative",
      excerpt: "We're excited to announce our new partnership with local municipalities to expand our impact.",
      category: "news",
      date: "March 22, 2023",
      author: "Dr. Amina Mensah",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 5,
      title: "Community Spotlight: How one Village Reduced Energy Costs by 40%",
      excerpt: "A case study of how our tools and training helped a community dramatically reduce their energy expenses.",
      category: "community",
      date: "March 15, 2023",
      author: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 6,
      title: "The Future of Sustainable Technology in Africa",
      excerpt: "Exploring how digital innovation can drive environmental sustainability across the continent.",
      category: "news",
      date: "February 28, 2023",
      author: "Dr. Amina Mensah",
      image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="page-content">
      <div className="container">
        <div className="section-title">
          <h2>Blog & News</h2>
          <p>Stay updated with our latest projects, insights, and impact stories</p>
        </div>

        <div className="dashboard-tabs">
          {blogCategories.map(category => (
            <button 
              key={category}
              className={`tab-button ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className="content-grid" style={{marginTop: "40px"}}>
          {filteredPosts.map(post => (
            <div key={post.id} className="content-card">
              <div style={{height: "200px", overflow: "hidden", borderRadius: "8px 8px 0 0"}}>
                <img 
                  src={post.image} 
                  alt={post.title}
                  style={{width: "100%", height: "100%", objectFit: "cover"}}
                />
              </div>
              <div style={{padding: "20px"}}>
                <span className="post-category">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px"}}>
                  <span className="post-date">{post.date}</span>
                  <span className="post-author">By {post.author}</span>
                </div>
                <button className="cta-button" style={{width: "100%", marginTop: "15px"}}>
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;