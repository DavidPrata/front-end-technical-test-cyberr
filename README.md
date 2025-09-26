# Rick and Morty Characters App

A responsive front-end application built with Next.js, TypeScript, Tailwind CSS, Hero UI, and Apollo Client that fetches and displays paginated data from the Rick and Morty GraphQL API.

## 🚀 Features

- **Search Interface**: Debounced search bar to filter characters by name
- **Paginated Table**: Responsive character table with pagination controls
- **Detail Drawer**: Side drawer showing detailed character information
- **Responsive Design**: Optimized for mobile, tablet, and desktop views
- **Type Safety**: Full TypeScript implementation with proper type definitions
- **Modern UI**: Clean, minimalist design using Tailwind CSS and Hero UI components

## 🛠 Tech Stack

- **Framework**: Next.js 15.5.3
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **UI Components**: Hero UI (Headless UI + Heroicons)
- **GraphQL Client**: Apollo Client
- **API**: Rick and Morty GraphQL API

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd front-end-technical-test-cyberr
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Apollo Provider
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── SearchBar.tsx       # Search input component
│   ├── CharacterTable.tsx  # Character list/table component
│   └── CharacterDetailDrawer.tsx # Character detail drawer
├── graphql/
│   └── queries.ts          # GraphQL queries
├── hooks/
│   └── useDebounce.ts      # Custom debounce hook
├── lib/
│   ├── apollo-client.ts    # Apollo Client configuration
│   └── apollo-provider.tsx # Apollo Provider wrapper
└── types/
    └── rick-and-morty.ts   # TypeScript type definitions
```

## 🎯 Key Components

### SearchBar
- Debounced input to limit API calls
- Real-time search functionality
- Clean, accessible design

### CharacterTable
- Responsive table (desktop) and card layout (mobile)
- Pagination controls with previous/next buttons
- Status indicators with color coding
- Click-to-view details functionality

### CharacterDetailDrawer
- Slide-in drawer from the right side
- Comprehensive character information display
- Episode list with scrollable content
- Responsive design for all screen sizes

## 🔧 API Integration

The app connects to the Rick and Morty GraphQL API at `https://rickandmortyapi.com/graphql` and uses the following queries:

- `GET_CHARACTERS`: Fetches paginated character data with optional filtering
- `GET_CHARACTER_BY_ID`: Fetches detailed character information

## 📱 Responsive Design

The application is fully responsive with:

- **Mobile (< 640px)**: Card-based layout with stacked information
- **Tablet (640px - 1024px)**: Optimized table layout
- **Desktop (> 1024px)**: Full table layout with all columns visible

## 🎨 Design Decisions

1. **Color Scheme**: Used Tailwind's default color palette with status-specific colors (green for alive, red for dead, gray for unknown)

2. **Typography**: Leveraged Next.js Geist font family for modern, readable text

3. **Spacing**: Consistent spacing using Tailwind's spacing scale

4. **Accessibility**: Proper ARIA labels, keyboard navigation, and screen reader support

5. **Performance**: Debounced search, efficient pagination, and optimized image loading

## 🚀 Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## 📋 Assumptions & Decisions

1. **Search Behavior**: Search resets pagination to page 1 for better UX
2. **Error Handling**: Graceful error display with user-friendly messages
3. **Loading States**: Spinner animation during data fetching
4. **Empty States**: Clear messaging when no characters are found
5. **Episode Display**: Limited to first 10 episodes in drawer to prevent overflow
6. **Image Optimization**: Used Next.js Image component for optimized loading
7. **Type Safety**: Comprehensive TypeScript types for all API responses

## 🔮 Future Enhancements

- Character filtering by status, species, gender
- Favorites functionality with local storage
- Character comparison feature
- Advanced search with multiple filters
- Dark mode toggle
- Character statistics and analytics

## 📄 License

This project is part of a technical assessment and is for demonstration purposes.