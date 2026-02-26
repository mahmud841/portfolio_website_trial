# 🎓 Research Portfolio - MERN Stack

A professional, modern portfolio website designed for researchers, PhD applicants, and software engineers. Built with Next.js 14, Express.js, and MongoDB.

![Portfolio Preview](./preview.png)

## ✨ Features

### 🎨 Design
- **Scholarly Dark Theme** - Professional navy/blue color scheme
- **Responsive Design** - Works on all devices
- **Smooth Animations** - Framer Motion powered interactions
- **Interactive Elements** - Hover effects, progress bars, animated stats

### 📄 Sections
1. **Home/Hero** - Animated intro with typing effect and stats
2. **About** - Bio, education, research interests
3. **Skills** - Interactive categorized skill display with progress bars
4. **Projects** - Filterable project gallery with status badges
5. **Services** - Professional services offered
6. **Publications** - Academic papers with expandable details
7. **Blog** - Technical blog posts
8. **Resume** - Timeline-based experience and education
9. **Contact** - Working contact form with email notifications

### 🛠️ Technical Features
- **Next.js 14** - App Router, Server Components
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **MongoDB** - Database for contacts, projects, blog posts
- **Express.js** - RESTful API backend
- **Nodemailer** - Email notifications

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MongoDB (local or Atlas)

### Installation

1. **Clone/Extract the project**
   ```bash
   # If using the zip file, extract it first
   unzip portfolio.zip
   cd portfolio
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Configure Environment Variables**
   ```bash
   # In the backend folder
   cp .env.example .env
   # Edit .env with your settings
   ```

5. **Start Development Servers**

   Terminal 1 - Frontend:
   ```bash
   cd frontend
   npm run dev
   ```

   Terminal 2 - Backend:
   ```bash
   cd backend
   npm run dev
   ```

6. **Open in Browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

---

## 📁 Project Structure

```
portfolio/
├── frontend/                 # Next.js frontend
│   ├── public/
│   │   ├── images/          # Project images
│   │   ├── icons/           # Tech icons
│   │   └── documents/       # Resume PDF
│   ├── src/
│   │   ├── app/             # Next.js App Router
│   │   │   ├── layout.tsx   # Root layout
│   │   │   ├── page.tsx     # Home page
│   │   │   └── globals.css  # Global styles
│   │   ├── components/
│   │   │   ├── layout/      # Navbar, Footer
│   │   │   ├── sections/    # Page sections
│   │   │   └── ui/          # Reusable components
│   │   ├── data/            # Static data
│   │   ├── lib/             # Utilities
│   │   └── hooks/           # Custom hooks
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── backend/                  # Express.js backend
│   ├── src/
│   │   ├── server.js        # Main entry point
│   │   ├── routes/          # API routes
│   │   ├── models/          # Mongoose models
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Custom middleware
│   │   └── config/          # Configuration
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## ⚙️ Configuration

### Frontend Configuration

Edit `src/data/index.ts` to customize your portfolio content:

```typescript
// Personal information
export const personalInfo = {
  name: 'Your Name',
  title: 'Research Assistant | PhD Applicant',
  email: 'your.email@example.com',
  // ... more fields
};

// Projects, publications, etc.
export const projects = [...];
export const publications = [...];
```

### Backend Configuration

Create `.env` file in the backend folder:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/portfolio

# Email (Gmail SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=your-app-password
EMAIL_TO=your.email@gmail.com

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Setting up Gmail SMTP
1. Go to Google Account → Security
2. Enable 2-Factor Authentication
3. Generate an App Password
4. Use the app password in `SMTP_PASS`

---

## 🎨 Customization

### Colors
Edit `tailwind.config.ts`:

```typescript
colors: {
  navy: { /* Navy shades */ },
  accent: { /* Primary accent color */ },
  teal: { /* Secondary accent */ },
}
```

### Fonts
The portfolio uses:
- **Playfair Display** - Headings (scholarly, elegant)
- **Inter** - Body text (modern, readable)
- **JetBrains Mono** - Code blocks

To change fonts, update `src/app/globals.css`.

### Adding Your Photo
Replace the placeholder in `Hero.tsx` with your image:

```tsx
import Image from 'next/image';

<Image
  src="/images/your-photo.jpg"
  alt="Your Name"
  fill
  className="object-cover"
/>
```

### Adding Resume PDF
Place your resume at `public/documents/resume.pdf`.

---

## 📱 API Endpoints

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - List all messages

### Projects
- `GET /api/projects` - List projects
- `GET /api/projects/featured` - Featured projects
- `GET /api/projects/:slug` - Single project
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Blog
- `GET /api/blog` - List posts
- `GET /api/blog/featured` - Featured posts
- `GET /api/blog/:slug` - Single post
- `POST /api/blog` - Create post
- `PUT /api/blog/:id` - Update post
- `DELETE /api/blog/:id` - Delete post

---

## 🚀 Deployment

### Frontend (Vercel)

1. Push your code to GitHub
2. Import project in Vercel
3. Set environment variables if needed
4. Deploy

### Backend (Railway/Render)

1. Create new project on Railway or Render
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### MongoDB Atlas

1. Create free cluster at mongodb.com
2. Get connection string
3. Update `MONGODB_URI` in backend `.env`

---

## 📝 Adding Content

### New Project
Add to `src/data/index.ts`:

```typescript
{
  id: 7,
  title: 'New Project',
  category: 'Research',
  description: 'Project description...',
  technologies: ['Tech1', 'Tech2'],
  links: { github: 'https://...' },
  featured: true,
  status: 'In Progress',
  date: '2025',
}
```

### New Publication
```typescript
{
  id: 3,
  title: 'Paper Title',
  authors: ['Your Name', 'Co-author'],
  journal: 'Journal Name',
  year: '2025',
  status: 'Published',
  abstract: '...',
  keywords: ['keyword1', 'keyword2'],
  doi: '10.xxxx/xxxxx',
  type: 'journal',
}
```

---

## 🔧 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or Atlas IP is whitelisted
- Check `MONGODB_URI` format

### Email Not Sending
- Verify Gmail App Password is correct
- Check if 2FA is enabled on Google account
- Ensure less secure apps are not blocked

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙏 Credits

- Design inspiration from Aceternity UI
- Icons from React Icons
- Animations from Framer Motion

---

## 📧 Support

If you have questions or need help customizing:
1. Create an issue on GitHub
2. Check the documentation above
3. Review the code comments

**Happy coding! Good luck with your PhD applications! 🎓**
