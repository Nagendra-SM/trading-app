# Trading Dashboard

A modern, responsive trading dashboard built with React, TypeScript, and Vite, featuring real-time data visualization and trading pair monitoring.

## 🚀 Features

- Real-time trading data visualization
- Multiple trading pairs across different markets (Forex, Crypto, etc.)
- Responsive design with collapsible sidebar
- Clean and intuitive user interface
- Built with modern React (v18+) and TypeScript
- Fast development experience with Vite
- State management with React Hooks
- Routing with React Router
- Styled with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Routing**: React Router v6
- **Backend**: Supabase (for data)
- **Linting**: ESLint
- **Formatting**: Prettier

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

## 🚦 Running the App

- Start the development server:
  ```bash
  npm run dev
  ```
- Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

- Build for production:
  ```bash
  npm run build
  ```

- Preview production build:
  ```bash
  npm run preview
  ```

## 🧪 Running Tests

To run type checking:
```bash
npm run typecheck
```

To run ESLint:
```bash
npm run lint
```

## 📂 Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── common/        # Common components used across the app
│   └── layout/        # Layout components (Header, Sidebar, etc.)
├── constants/         # Application constants and configurations
├── pages/             # Page components
├── types/             # TypeScript type definitions
└── App.tsx            # Main application component
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) for the amazing build tool
- [React](https://reactjs.org/) for the UI library
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide Icons](https://lucide.dev/) for the beautiful icons
