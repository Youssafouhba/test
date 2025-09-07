# Pokémon Explorer App

A modern, responsive Pokémon explorer built with React, TypeScript, Redux, and the PokéAPI. Features infinite scroll, detailed Pokémon information, and comprehensive testing.

## 🚀 Features

- **Infinite Scroll**: Browse through all Pokémon with smooth infinite scrolling
- **Detailed Modal**: Click any Pokémon to view detailed stats, abilities, and information
- **Search Functionality**: Find specific Pokémon quickly
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Type-based Color Coding**: Visual indicators based on Pokémon types
- **Loading States**: Skeleton screens and smooth loading animations
- **Accessibility**: Full keyboard navigation and screen reader support
- **Error Handling**: Graceful error states with retry functionality

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Next.js 14
- **State Management**: Redux Toolkit, Redux-Saga
- **Styling**: Tailwind CSS, shadcn/ui components
- **API**: PokéAPI v2
- **Testing**: Jest, React Testing Library, Playwright
- **Build Tools**: Next.js, TypeScript

## 📦 Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd pokemon-explorer
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

### Unit Tests
Run Jest and React Testing Library tests:
\`\`\`bash
npm run test
\`\`\`

Run tests in watch mode:
\`\`\`bash
npm run test:watch
\`\`\`

Generate coverage report:
\`\`\`bash
npm run test:coverage
\`\`\`

### End-to-End Tests
Run Playwright E2E tests:
\`\`\`bash
npm run test:e2e
\`\`\`

Run E2E tests in headed mode:
\`\`\`bash
npm run test:e2e:headed
\`\`\`

## 🏗️ Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main application page
│   ├── layout.tsx         # Root layout with providers
│   └── globals.css        # Global styles and design tokens
├── components/            # React components
│   ├── pokemon/          # Pokémon-specific components
│   │   ├── pokemon-card.tsx
│   │   ├── pokemon-grid.tsx
│   │   ├── pokemon-detail-modal.tsx
│   │   └── search-bar.tsx
│   ├── providers/        # Context providers
│   └── ui/              # Reusable UI components
├── store/               # Redux store configuration
│   ├── store.ts         # Store setup
│   ├── pokemonSlice.ts  # Pokémon state slice
│   ├── pokemonSagas.ts  # Redux-Saga effects
│   └── rootSaga.ts      # Root saga
├── services/            # API services
│   └── pokemonApi.ts    # PokéAPI integration
├── types/               # TypeScript type definitions
│   └── pokemon.ts       # Pokémon-related types
├── utils/               # Utility functions
│   └── pokemonHelpers.ts
├── hooks/               # Custom React hooks
│   ├── redux.ts         # Typed Redux hooks
│   └── useInfiniteScroll.ts
├── __tests__/           # Unit tests
├── e2e/                 # End-to-end tests
└── public/              # Static assets
\`\`\`

## 🎯 Key Features Implementation

### Redux with Sagas
- **State Management**: Centralized state using Redux Toolkit
- **Side Effects**: API calls handled by Redux-Saga
- **Type Safety**: Fully typed Redux store and actions

### Infinite Scroll
- **Performance**: Efficient loading with Intersection Observer API
- **UX**: Smooth scrolling with loading indicators
- **Error Handling**: Retry mechanisms for failed requests

### Responsive Design
- **CSS Grid**: Responsive grid layout for Pokémon cards
- **Mobile-First**: Optimized for all screen sizes
- **Accessibility**: WCAG compliant with proper ARIA labels

### Testing Strategy
- **Unit Tests**: Component logic, Redux reducers, API services
- **Integration Tests**: Component interactions and data flow
- **E2E Tests**: Complete user workflows across browsers

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage
- `npm run test:e2e` - Run E2E tests
- `npm run test:e2e:headed` - Run E2E tests with browser UI

## 🌟 Performance Optimizations

- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic code splitting with Next.js
- **Caching**: API response caching for improved performance
- **Skeleton Loading**: Smooth loading states for better UX

## 🎨 Design System

- **Color Palette**: Pokémon-inspired color scheme with type-based coding
- **Typography**: Clean, readable fonts with proper hierarchy
- **Animations**: Smooth transitions and micro-interactions
- **Components**: Consistent design language using shadcn/ui

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [PokéAPI](https://pokeapi.co/) for providing the Pokémon data
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## 🐛 Known Issues

- None currently reported

## 🔮 Future Enhancements

- [ ] Pokémon comparison feature
- [ ] Favorites system with local storage
- [ ] Advanced filtering by type, generation, stats
- [ ] Pokémon evolution chain visualization
- [ ] Battle calculator
- [ ] Dark/light theme toggle
