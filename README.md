# Blog Website

A fully responsive blog website built with vanilla HTML, CSS, and JavaScript featuring search, filtering, dark mode, and reading progress tracking.

## 📁 Project Structure

```
blog-website/
├── index.html          # Homepage with latest posts
├── blogs.html          # All blogs with filters
├── post.html           # Single blog post page
├── css/
│   └── style.css      # Complete styling
├── js/
│   └── script.js      # Blog functionality
└── assets/            # Assets folder
```

## ✨ Features Implemented

### Core Features
- ✅ Homepage with hero section
- ✅ Blog listing page with grid layout
- ✅ Single blog post page with full content
- ✅ 12 sample blog posts with real content
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Sticky navigation bar

### Blog Post Features
- 📝 Cover image
- 📌 Title and excerpt
- 👤 Author name and avatar
- 📅 Publish date
- ⏱️ Estimated reading time
- 🏷️ Category badges
- 🔖 Tags
- 📖 Full blog content
- 👨‍💼 Author bio section
- 📤 Social share buttons (UI)

### JavaScript Functionality
- 🔍 Search blogs by title/content
- 🏷️ Filter by category
- 📊 Sort by latest/oldest
- 📄 Pagination (6 posts per page)
- 🌓 Dark/Light mode toggle
- 💾 Theme saved in localStorage
- 📈 Reading progress bar
- 🎯 Dynamic content rendering

### UI/UX Features
- 🎨 Clean, minimal design
- ✨ Smooth animations
- 🖱️ Hover effects on cards
- 📱 Mobile-responsive menu
- 📖 Readable typography
- 🎭 Smooth scrolling
- 💫 Card hover animations

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Indigo (#6366f1)
- **Light Mode**: White background, dark text
- **Dark Mode**: Dark background, light text

### Typography
- **Font**: Georgia (serif) for elegant reading
- **Line Height**: 1.7 for comfortable reading
- **Font Sizes**: Responsive and hierarchical

### Layout
- **Grid**: Auto-fill responsive grid
- **Max Width**: 1200px container
- **Spacing**: Consistent padding and margins

## 🚀 How to Use

1. Open `index.html` in any modern browser
2. Browse latest posts on homepage
3. Click "All Blogs" to see all posts with filters
4. Use search to find specific posts
5. Filter by category or sort by date
6. Click any blog card to read full post
7. Toggle dark mode with 🌙 button

## 📝 Blog Data Structure

```javascript
{
    id: 1,
    title: "Blog Title",
    category: "Technology",
    author: "John Doe",
    date: "2024-01-15",
    image: "image-url",
    excerpt: "Short description...",
    content: "Full blog content...",
    tags: ["HTML", "CSS", "JavaScript"],
    readTime: 5
}
```

## 📄 Pages

### 1. Homepage (index.html)
- Hero section with site title and tagline
- Latest blog posts grid
- Pagination controls
- Newsletter subscription form

### 2. Blog Listing (blogs.html)
- All blog posts
- Search functionality
- Category filter dropdown
- Sort by date (latest/oldest)
- Pagination

### 3. Single Post (post.html)
- Full blog content
- Cover image
- Author information
- Reading time estimate
- Tags
- Social share buttons
- Author bio section
- Reading progress bar

## 🔧 JavaScript Features

### BlogApp Class
```javascript
- Theme management
- Blog filtering
- Search functionality
- Sorting
- Pagination
- Dynamic rendering
- Reading progress tracking
```

### Key Methods
- `filterBlogs()` - Filter by category
- `searchBlogs()` - Search functionality
- `sortBlogs()` - Sort by date
- `renderBlogs()` - Display blog cards
- `loadPost()` - Load single post
- `toggleTheme()` - Switch themes

## 🎯 Categories

- Technology
- AI
- Lifestyle
- Travel
- Design
- Business
- Photography

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 768px
- **Mobile**: < 768px

### Mobile Features
- Hamburger menu
- Single column grid
- Optimized spacing
- Touch-friendly buttons

## 💾 LocalStorage

- **blogTheme**: Stores theme preference (light/dark)
- **currentBlogId**: Stores selected blog ID

## ✨ Animations

- Fade-in on page load
- Card hover lift effect
- Smooth theme transitions
- Reading progress animation
- Button hover effects

## 🎨 Customization

### Change Primary Color
Edit in `css/style.css`:
```css
:root {
    --primary: #6366f1; /* Your color */
}
```

### Add New Blog Post
Add to `blogs` array in `js/script.js`:
```javascript
{
    id: 13,
    title: "Your Title",
    category: "Category",
    author: "Author Name",
    date: "2024-03-15",
    image: "image-url",
    excerpt: "Short description",
    content: "Full content",
    tags: ["tag1", "tag2"],
    readTime: 5
}
```

### Modify Blogs Per Page
Change in `js/script.js`:
```javascript
this.blogsPerPage = 9; // Change from 6 to 9
```

## 🌟 Bonus Features Implemented

- ✅ Reading progress bar
- ✅ Estimated reading time
- ✅ Newsletter subscription UI
- ✅ Author bio with avatar
- ✅ Social share buttons
- ✅ Tag system
- ✅ Category badges
- ✅ Mobile-responsive menu

## ✅ Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🎯 Future Enhancements

- Comments section
- Related posts
- Search highlighting
- Infinite scroll
- Blog post likes
- Share count
- RSS feed
- Print stylesheet
- Backend integration
- User authentication

## 📦 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Grid, Flexbox, Variables, Animations
- **JavaScript (ES6+)**: Classes, Arrow functions, Template literals
- **Unsplash**: Blog post images
- **UI Avatars**: Author avatars
- **No frameworks or libraries**

## 🔐 Notes

- All blog data is stored in JavaScript
- Images are from Unsplash (free to use)
- Author avatars generated via UI Avatars API
- No backend required
- Fully client-side application

## 📝 Code Structure

### HTML
- Semantic structure
- Accessible markup
- SEO-friendly
- Clean hierarchy

### CSS
- CSS variables for theming
- Mobile-first approach
- Modular styling
- Smooth transitions

### JavaScript
- Class-based architecture
- Modular methods
- Event delegation
- Clean code practices

---

**Created with ❤️ using Vanilla JavaScript**
