# 🎬 Stakpak MovieDB Template

A beautiful, modern movie database application built with Next.js 15, TMDB API, and Turso database. Features server-side rendering, parallel data fetching, streaming UI, favorites, reviews, and a stunning glassmorphic design.

**Created by:** [Mostafa Ashraf](https://github.com/mstfash) @ [Stakpak](https://stakpak.dev)

<img width="1200" alt="Stakpak MovieDB Template" src="https://github.com/user-attachments/assets/b78fd54e-574b-43b9-8f8f-943d14722e64" />


## ✨ Features

### 🎯 Core Features
- 🎬 **Browse Movies** - Popular, trending, top-rated, and upcoming movies
- 🔍 **Advanced Search** - Server-side search with real-time results
- 📄 **Movie Details** - Comprehensive information including cast, crew, trailers, and similar movies
- ❤️ **Favorites** - Save your favorite movies to your personal collection
- ⭐ **Reviews** - Write and read user reviews with ratings
- 🎨 **Beautiful UI** - Modern glassmorphic design with smooth animations

### ⚡ Technical Highlights
- **Server-Side Rendering (SSR)** - Fast initial page loads with perfect SEO
- **Parallel Data Fetching** - Load multiple data sources simultaneously
- **React Suspense** - Streaming UI for better perceived performance
- **Optimistic Updates** - Instant UI feedback for better UX
- **Image Optimization** - Next.js Image component with proper sizing
- **Type Safety** - Full TypeScript support throughout
- **Database Storage** - Store favorites and reviews in Turso SQLite

## 🚀 Stack

- **Next.js 15** - React framework with App Router
- **TMDB API** - The Movie Database API for movie data
- **Server Actions** - Form handling and data mutations
- **Drizzle ORM** - Type-safe database operations
- **Turso Database** - Serverless SQLite database
- **TypeScript** - Full type safety
- **Tailwind CSS v4** - Modern utility-first styling
- **Next.js Image** - Optimized image loading

## 🏁 Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/stakpak/nextjs-turso-moviedb-template.git
cd nextjs-turso-moviedb-template
```

### 2. Install dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```env
# TMDB API Key (Required)
TMDB_API_KEY=your_tmdb_api_key_here

# Turso Database (Required)
TURSO_DATABASE_URL=your_turso_database_url
TURSO_AUTH_TOKEN=your_turso_auth_token
```

**Getting TMDB API Key:**
1. Sign up at [TMDB](https://www.themoviedb.org/)
2. Go to Settings > API
3. Request an API key (it's free!)
4. Copy your API key

**Getting Turso credentials:**
1. Install Turso CLI: `curl -sSfL https://get.tur.so/install.sh | bash`
2. Sign up: `turso auth signup`
3. Create a database: `turso db create stakpak-moviedb`
4. Get the URL: `turso db show stakpak-moviedb --url`
5. Get the token: `turso db tokens create stakpak-moviedb`

### 4. Initialize the database

```bash
npm run db:generate
npm run db:push
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your movie database! 🎉

## 📦 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate migration files from schema changes
- `npm run db:push` - Push schema changes directly to the database
- `npm run db:migrate` - Run migrations against the database
- `npm run db:studio` - Open Drizzle Studio for visual database management

## 🗄️ Database Schema

### Favorites Table
Stores user's favorite movies locally:
```typescript
{
  id: number (primary key)
  movieId: number (unique, TMDB movie ID)
  title: string
  posterPath: string
  backdropPath: string
  overview: string
  releaseDate: string
  voteAverage: number
  addedAt: timestamp
}
```

### Reviews Table
Stores user reviews and ratings:
```typescript
{
  id: number (primary key)
  movieId: number (TMDB movie ID)
  movieTitle: string
  rating: number (1-10)
  review: string
  createdAt: timestamp
}
```

## 🎨 Key Pages & Features

### Home Page (`/`)
- Trending movies (updated weekly)
- Popular movies
- Top-rated movies
- Search functionality
- All rendered with SSR for perfect SEO

### Movie Details (`/movie/[id]`)
- Full movie information with backdrop hero
- Cast and crew with photos
- Trailers and videos
- User reviews with ratings
- Similar movie recommendations
- Parallel data fetching for optimal performance

### Search (`/search?q=query`)
- Server-side search results
- Real-time filtering
- Pagination support

### Favorites (`/favorites`)
- Personal collection of favorite movies
- Stored in Turso database
- Instant add/remove with optimistic updates

### Top Rated (`/top-rated`)
- Browse highest-rated movies
- Server-side rendered for SEO

## 🖼️ Image Handling

The app properly handles TMDB images with multiple sizes:
- **Posters**: Small (185px), Medium (342px), Large (500px)
- **Backdrops**: Small (300px), Medium (780px), Large (1280px)
- **Profiles**: Small (185px)
- All images use Next.js Image component for optimization
- Fallback placeholder for missing images

## 🎯 SSR Features Showcased

This template demonstrates powerful Next.js 15 SSR capabilities:

1. **Server Components by Default** - All pages are server-rendered
2. **Parallel Data Fetching** - Movie details page fetches 5 data sources simultaneously
3. **React Suspense** - Streaming UI with loading states
4. **Dynamic Metadata** - SEO-optimized meta tags per movie
5. **Server Actions** - Form submissions without API routes
6. **Image Optimization** - Automatic image optimization and lazy loading
7. **Caching Strategy** - 1-hour cache for TMDB API calls
8. **Dynamic Routes** - Movie detail pages with ISR

## 🚀 Deployment

### Environment Variables

Before deploying, make sure to set these environment variables:

```env
TMDB_API_KEY=your_tmdb_api_key_here
TURSO_DATABASE_URL=your_turso_database_url
TURSO_AUTH_TOKEN=your_turso_auth_token
```

### Deploy to Any Platform

This is a standard Next.js app and can be deployed to any platform supporting Next.js 15:

1. Build the application: `npm run build`
2. Set the required environment variables
3. Run the production server: `npm start`

**Supported platforms:**
- Netlify
- Railway
- Fly.io
- AWS Amplify
- DigitalOcean App Platform
- Heroku
- Any VPS or server with Node.js support

## 🎨 Customization

### Change Colors
Edit `app/globals.css`:
```css
:root {
  --background: #0a0a0a;
  --foreground: #ededed;
}
```

### Modify Movie Grid
Adjust grid columns in components:
```tsx
className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
```

### Add More Features
- Implement pagination for browse pages
- Add genre filtering
- Create user profiles
- Add watchlist functionality
- Implement movie recommendations based on favorites

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This template is open source and available under the [MIT License](LICENSE).

## 💬 Support

- **Issues**: [GitHub Issues](https://github.com/stakpak/nextjs-turso-moviedb-template/issues)
- **Discussions**: [GitHub Discussions](https://github.com/stakpak/nextjs-turso-moviedb-template/discussions)
- **TMDB API**: [TMDB Documentation](https://developers.themoviedb.org/3)
- **Turso Discord**: [Join Turso Discord](https://tur.so/discord)
- **Stakpak**: [Visit Stakpak](https://stakpak.dev)

## 👨‍💻 Author

**Mostafa Ashraf**
- GitHub: [@mstfash](https://github.com/mstfash)
- Software Engineer @ [Stakpak](https://stakpak.dev)

## 🌟 Acknowledgments

Built with love by [Stakpak](https://stakpak.dev) using:
- [Next.js](https://nextjs.org) - The React Framework
- [TMDB](https://www.themoviedb.org/) - Movie Database API
- [Turso](https://turso.tech) - Serverless SQLite Database
- [Drizzle ORM](https://orm.drizzle.team) - Type-safe ORM
- [Tailwind CSS](https://tailwindcss.com) - Styling

---

**⚠️ Note**: This product uses the TMDB API but is not endorsed or certified by TMDB.

Made with 💙 by [Mostafa Ashraf](https://github.com/mstfash) @ [Stakpak](https://stakpak.dev)
