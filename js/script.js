// Blog Data
const blogs = [
    { id: 1, title: "Getting Started with Web Development", category: "Technology", author: "John Doe", date: "2024-01-15", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600", excerpt: "Learn the fundamentals of web development and start your coding journey today.", content: "Web development is an exciting field that combines creativity with technical skills. In this comprehensive guide, we'll explore the essential technologies you need to master...", tags: ["HTML", "CSS", "JavaScript"], readTime: 5 },
    { id: 2, title: "The Future of Artificial Intelligence", category: "AI", author: "Jane Smith", date: "2024-01-20", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600", excerpt: "Exploring how AI is transforming industries and shaping our future.", content: "Artificial Intelligence is revolutionizing every aspect of our lives. From healthcare to transportation, AI is making significant impacts...", tags: ["AI", "Machine Learning", "Future"], readTime: 8 },
    { id: 3, title: "Mastering React Hooks", category: "Technology", author: "Mike Johnson", date: "2024-01-25", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600", excerpt: "A deep dive into React Hooks and how to use them effectively.", content: "React Hooks have transformed the way we write React components. This guide will help you understand useState, useEffect, and custom hooks...", tags: ["React", "JavaScript", "Frontend"], readTime: 10 },
    { id: 4, title: "Healthy Living Tips for Busy Professionals", category: "Lifestyle", author: "Sarah Williams", date: "2024-02-01", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600", excerpt: "Simple strategies to maintain a healthy lifestyle despite a busy schedule.", content: "Maintaining health while managing a busy career can be challenging. Here are practical tips to help you stay fit and healthy...", tags: ["Health", "Wellness", "Productivity"], readTime: 6 },
    { id: 5, title: "Travel Guide: Hidden Gems in Europe", category: "Travel", author: "David Brown", date: "2024-02-05", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600", excerpt: "Discover lesser-known destinations that offer authentic European experiences.", content: "Europe is full of hidden treasures waiting to be explored. Beyond the popular tourist spots, there are charming villages and cities...", tags: ["Travel", "Europe", "Adventure"], readTime: 7 },
    { id: 6, title: "Understanding Blockchain Technology", category: "Technology", author: "Emily Davis", date: "2024-02-10", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600", excerpt: "A beginner's guide to blockchain and its applications.", content: "Blockchain technology is more than just cryptocurrency. Learn about its potential applications in various industries...", tags: ["Blockchain", "Crypto", "Technology"], readTime: 9 },
    { id: 7, title: "Minimalist Interior Design Ideas", category: "Design", author: "Alex Turner", date: "2024-02-15", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600", excerpt: "Create a peaceful and functional living space with minimalist design.", content: "Minimalism is about living with less and creating spaces that bring peace and clarity. Here's how to achieve it...", tags: ["Design", "Home", "Minimalism"], readTime: 5 },
    { id: 8, title: "Digital Marketing Strategies for 2024", category: "Business", author: "Chris Martin", date: "2024-02-20", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600", excerpt: "Stay ahead with the latest digital marketing trends and strategies.", content: "Digital marketing is constantly evolving. Discover the strategies that will dominate in 2024 and how to implement them...", tags: ["Marketing", "Business", "Digital"], readTime: 8 },
    { id: 9, title: "Photography Tips for Beginners", category: "Photography", author: "Lisa Anderson", date: "2024-02-25", image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600", excerpt: "Essential photography techniques to improve your skills.", content: "Photography is an art that anyone can learn. Start with these fundamental techniques to capture stunning images...", tags: ["Photography", "Art", "Tutorial"], readTime: 6 },
    { id: 10, title: "The Rise of Remote Work", category: "Business", author: "Tom Wilson", date: "2024-03-01", image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=600", excerpt: "How remote work is changing the modern workplace.", content: "Remote work has become the new normal. Explore its benefits, challenges, and best practices for success...", tags: ["Remote Work", "Career", "Productivity"], readTime: 7 },
    { id: 11, title: "Sustainable Living: Small Changes, Big Impact", category: "Lifestyle", author: "Emma Green", date: "2024-03-05", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600", excerpt: "Simple ways to live more sustainably and reduce your carbon footprint.", content: "Sustainability starts with small daily choices. Learn how to make eco-friendly decisions that benefit the planet...", tags: ["Sustainability", "Environment", "Lifestyle"], readTime: 5 },
    { id: 12, title: "Cybersecurity Best Practices", category: "Technology", author: "Robert Lee", date: "2024-03-10", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600", excerpt: "Protect yourself and your data in the digital age.", content: "Cybersecurity is crucial in today's connected world. Follow these best practices to keep your data safe...", tags: ["Security", "Technology", "Privacy"], readTime: 8 }
];

// Blog App
class BlogApp {
    constructor() {
        this.blogs = blogs;
        this.filteredBlogs = [...blogs];
        this.currentPage = 1;
        this.blogsPerPage = 6;
        this.currentCategory = 'all';
        this.currentSort = 'latest';
        
        this.loadUserBlogs();
        this.initElements();
        this.bindEvents();
        this.loadTheme();
        this.renderBlogs();
    }

    initElements() {
        this.blogGrid = document.getElementById('blogGrid');
        this.categoryFilter = document.getElementById('categoryFilter');
        this.sortFilter = document.getElementById('sortFilter');
        this.searchInput = document.getElementById('searchInput');
        this.themeToggle = document.getElementById('themeToggle');
        this.mobileToggle = document.getElementById('mobileToggle');
        this.navMenu = document.getElementById('navMenu');
    }

    bindEvents() {
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', () => {
                this.navMenu.classList.toggle('show');
            });
        }

        if (this.categoryFilter) {
            this.categoryFilter.addEventListener('change', (e) => {
                this.currentCategory = e.target.value;
                this.filterBlogs();
            });
        }

        if (this.sortFilter) {
            this.sortFilter.addEventListener('change', (e) => {
                this.currentSort = e.target.value;
                this.sortBlogs();
            });
        }

        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => {
                this.searchBlogs(e.target.value);
            });
        }

        // Reading progress for single post
        if (document.querySelector('.post-content')) {
            window.addEventListener('scroll', () => this.updateReadingProgress());
        }
    }

    // Theme
    loadTheme() {
        const theme = localStorage.getItem('blogTheme') || 'light';
        document.documentElement.setAttribute('data-theme', theme);
        if (this.themeToggle) {
            this.themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        this.themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        localStorage.setItem('blogTheme', newTheme);
    }

    // Filter & Search
    filterBlogs() {
        if (this.currentCategory === 'all') {
            this.filteredBlogs = [...this.blogs];
        } else {
            this.filteredBlogs = this.blogs.filter(blog => blog.category === this.currentCategory);
        }
        this.sortBlogs();
    }

    sortBlogs() {
        if (this.currentSort === 'latest') {
            this.filteredBlogs.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else {
            this.filteredBlogs.sort((a, b) => new Date(a.date) - new Date(b.date));
        }
        this.renderBlogs();
    }

    searchBlogs(query) {
        const searchTerm = query.toLowerCase();
        this.filteredBlogs = this.blogs.filter(blog => 
            blog.title.toLowerCase().includes(searchTerm) ||
            blog.content.toLowerCase().includes(searchTerm) ||
            blog.excerpt.toLowerCase().includes(searchTerm)
        );
        this.renderBlogs();
    }

    // Render
    renderBlogs() {
        if (!this.blogGrid) return;

        const start = (this.currentPage - 1) * this.blogsPerPage;
        const end = start + this.blogsPerPage;
        const blogsToShow = this.filteredBlogs.slice(start, end);

        this.blogGrid.innerHTML = blogsToShow.map(blog => `
            <div class="blog-card" onclick="blog.viewPost(${blog.id})">
                <img src="${blog.image}" alt="${blog.title}" class="blog-image">
                <div class="blog-content">
                    <div class="blog-meta">
                        <span class="blog-category">${blog.category}</span>
                        <span>${blog.date}</span>
                        <span class="reading-time">📖 ${blog.readTime} min read</span>
                    </div>
                    <h3 class="blog-title">${blog.title}</h3>
                    <p class="blog-excerpt">${blog.excerpt}</p>
                    <div class="blog-footer">
                        <div class="author">
                            <img src="https://ui-avatars.com/api/?name=${blog.author.replace(' ', '+')}&background=6366f1&color=fff" alt="${blog.author}" class="author-avatar">
                            <span>${blog.author}</span>
                        </div>
                        <a href="post.html?id=${blog.id}" class="read-more">Read More →</a>
                    </div>
                </div>
            </div>
        `).join('');

        this.renderPagination();
    }

    renderPagination() {
        const pagination = document.getElementById('pagination');
        if (!pagination) return;

        const totalPages = Math.ceil(this.filteredBlogs.length / this.blogsPerPage);
        
        let html = '';
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="${i === this.currentPage ? 'active' : ''}" onclick="blog.goToPage(${i})">${i}</button>`;
        }
        
        pagination.innerHTML = html;
    }

    goToPage(page) {
        this.currentPage = page;
        this.renderBlogs();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    viewPost(id) {
        localStorage.setItem('currentBlogId', id);
        window.location.href = `post.html?id=${id}`;
    }

    // Single Post
    loadPost() {
        const urlParams = new URLSearchParams(window.location.search);
        const id = parseInt(urlParams.get('id'));
        const blog = this.blogs.find(b => b.id === id);

        if (!blog) {
            window.location.href = 'index.html';
            return;
        }

        document.getElementById('postTitle').textContent = blog.title;
        document.getElementById('postDate').textContent = blog.date;
        document.getElementById('postAuthor').textContent = blog.author;
        document.getElementById('postReadTime').textContent = `${blog.readTime} min read`;
        document.getElementById('postImage').src = blog.image;
        document.getElementById('postContent').innerHTML = `
            <p>${blog.content}</p>
            <h2>Key Takeaways</h2>
            <p>This article covers the essential aspects of ${blog.title.toLowerCase()}. Understanding these concepts will help you in your journey.</p>
            <p>Remember to practice regularly and stay updated with the latest trends in ${blog.category.toLowerCase()}.</p>
        `;

        // Tags
        const tagsContainer = document.getElementById('postTags');
        tagsContainer.innerHTML = blog.tags.map(tag => `<span class="tag">#${tag}</span>`).join('');

        // Author Bio
        document.getElementById('authorAvatar').src = `https://ui-avatars.com/api/?name=${blog.author.replace(' ', '+')}&background=6366f1&color=fff&size=100`;
        document.getElementById('authorName').textContent = blog.author;
        document.getElementById('authorBio').textContent = `${blog.author} is a passionate writer and expert in ${blog.category}. With years of experience, they share insights to help readers grow.`;
    }

    updateReadingProgress() {
        const content = document.querySelector('.post-content');
        if (!content) return;

        const windowHeight = window.innerHeight;
        const contentHeight = content.offsetHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / (contentHeight - windowHeight + 200)) * 100;

        const progressBar = document.querySelector('.reading-progress');
        if (progressBar) {
            progressBar.style.width = Math.min(progress, 100) + '%';
        }
    }

    // Create Post
    setupCreateForm() {
        const form = document.getElementById('createPostForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.createPost();
        });
    }

    createPost() {
        const newPost = {
            id: this.blogs.length + 1,
            title: document.getElementById('postTitleInput').value,
            category: document.getElementById('postCategory').value,
            author: document.getElementById('postAuthor').value,
            date: new Date().toISOString().split('T')[0],
            image: document.getElementById('postImage').value,
            excerpt: document.getElementById('postExcerpt').value,
            content: document.getElementById('postContent').value,
            tags: document.getElementById('postTags').value.split(',').map(t => t.trim()),
            readTime: parseInt(document.getElementById('postReadTime').value)
        };

        // Add to blogs array
        this.blogs.unshift(newPost);
        
        // Save to localStorage
        const savedBlogs = JSON.parse(localStorage.getItem('userBlogs') || '[]');
        savedBlogs.unshift(newPost);
        localStorage.setItem('userBlogs', JSON.stringify(savedBlogs));

        // Show success message
        this.showSuccessMessage('Post published successfully!');

        // Redirect after 2 seconds
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }

    previewPost() {
        const title = document.getElementById('postTitleInput').value;
        const content = document.getElementById('postContent').value;
        const author = document.getElementById('postAuthor').value;
        const category = document.getElementById('postCategory').value;

        if (!title || !content) {
            alert('Please fill in title and content to preview');
            return;
        }

        const modal = document.getElementById('previewModal');
        const previewContent = document.getElementById('previewContent');

        previewContent.innerHTML = `
            <div class="blog-category">${category}</div>
            <h1 style="margin: 20px 0;">${title}</h1>
            <p style="color: var(--text-light); margin-bottom: 20px;">By ${author}</p>
            <div style="line-height: 1.8;">${content}</div>
        `;

        modal.classList.add('show');
    }

    closePreview() {
        document.getElementById('previewModal').classList.remove('show');
    }

    showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = message;
        
        const form = document.querySelector('.create-post-form');
        form.insertBefore(successDiv, form.firstChild);

        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }

    // Load user-created blogs
    loadUserBlogs() {
        const savedBlogs = JSON.parse(localStorage.getItem('userBlogs') || '[]');
        this.blogs = [...savedBlogs, ...blogs];
        this.filteredBlogs = [...this.blogs];
    }

    // Contact Form
    setupContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleContactSubmit();
        });
    }

    handleContactSubmit() {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Show success message
        this.showSuccessMessage('Thank you for your message! We\'ll get back to you soon.');

        // Reset form
        document.getElementById('contactForm').reset();

        // In a real application, you would send this data to a server
        console.log('Contact form submitted:', { name, email, subject, message });
    }
}

// Initialize
let blog;
document.addEventListener('DOMContentLoaded', () => {
    blog = new BlogApp();
    
    // Load post if on post page
    if (window.location.pathname.includes('post.html')) {
        blog.loadPost();
    }
    
    // Handle create post form
    if (window.location.pathname.includes('create.html')) {
        blog.setupCreateForm();
    }
    
    // Handle contact form
    if (window.location.pathname.includes('contact.html')) {
        blog.setupContactForm();
    }
});
