# Agentic Orchestrator

**Enterprise-grade mobile application for managing autonomous AI agents that orchestrate DevOps and Development teams to generate high-quality applications.**

![App Icon](./assets/images/icon.png)

## Overview

Agentic Orchestrator is a comprehensive mobile platform designed to manage and coordinate autonomous AI agents in enterprise software development environments. The application provides real-time monitoring, team coordination, and application generation capabilities, all wrapped in a beautiful, iOS-native interface.

## Key Features

### 🤖 Agent Management (Module 1)
- **Dashboard Overview**: Real-time statistics and active agent monitoring
- **Agent Library**: Browse and manage all AI agents with search and filtering
- **Agent Details**: View performance metrics, capabilities, and task history
- **Agent Creation**: Easy-to-use modal flow for creating new agents
- **Agent Types**: DevOps, Frontend, Backend, Full Stack, QA, and Architect agents
- **Status Tracking**: Active, Idle, Error, and Training states with visual indicators

### 👥 Team Coordination (Module 2)
- **Team Management**: Create and organize development teams
- **Member Roles**: Lead, Senior, Mid, and Junior role assignments
- **Team Performance**: Track success rates and active projects
- **Team Analytics**: Monitor team efficiency and productivity

### 📁 Application Generation (Module 3)
- **Project Dashboard**: View all projects with status filtering
- **Project Creation**: Generate applications with AI agent orchestration
- **Technology Stack**: Support for multiple tech stacks (React, Node.js, Python, etc.)
- **Progress Tracking**: Real-time progress indicators and quality scores
- **Deployment Status**: Monitor deployment pipeline and live applications
- **Agent Assignment**: Assign multiple agents to projects based on requirements

### 📊 Analytics & Monitoring
- **Performance Metrics**: System-wide statistics and trends
- **Agent Leaderboard**: Top-performing agents by success rate
- **Project Status**: Overview of all project statuses
- **System Health**: Resource usage and uptime monitoring

## Technology Stack

### Frontend
- **Framework**: React Native with Expo SDK 54
- **Language**: TypeScript 5.9
- **Navigation**: Expo Router 6
- **UI**: Custom components with iOS Human Interface Guidelines
- **Animations**: react-native-reanimated 4.x
- **Gestures**: react-native-gesture-handler for swipe actions
- **Storage**: AsyncStorage for local + MySQL for cloud sync
- **State Management**: React hooks with tRPC client

### Backend
- **API**: tRPC for type-safe endpoints
- **Database**: MySQL with Drizzle ORM
- **Authentication**: Manus OAuth
- **File System**: expo-file-system for data export
- **Sharing**: expo-sharing for file distribution

## Design Philosophy

The app follows **Apple Human Interface Guidelines** to feel like a first-party iOS application:

- **Mobile-first**: Portrait orientation (9:16), optimized for one-handed usage
- **Color Palette**: Electric Blue (#0A84FF) primary with Cyan (#64D2FF) accents
- **Typography**: System fonts with clear hierarchy (34pt → 12pt)
- **Spacing**: Consistent 8pt grid system
- **Corner Radius**: Buttons 12pt, Cards 16pt, Sheets 24pt
- **Touch Targets**: Minimum 44pt × 44pt for all interactive elements

## Project Structure

```
app/
  (tabs)/
    index.tsx          ← Dashboard screen
    agents.tsx         ← Agents list
    teams.tsx          ← Teams list
    projects.tsx       ← Projects list
    analytics.tsx      ← Analytics dashboard
  agent/[id].tsx       ← Agent detail screen
  create-agent.tsx     ← Create agent modal
  _layout.tsx          ← Root navigation
components/
  ui/
    status-badge.tsx   ← Status indicator component
    metric-card.tsx    ← Metric display component
    progress-ring.tsx  ← Circular progress component
    icon-symbol.tsx    ← Icon mapping
  themed-text.tsx      ← Themed text component
  themed-view.tsx      ← Themed view component
constants/
  theme.ts             ← App colors and fonts
data/
  mock-data.ts         ← Sample data for agents, teams, projects
lib/
  storage.ts           ← AsyncStorage utilities
types/
  index.ts             ← TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 22.x
- Expo Go app (for mobile testing)
- iOS Simulator or Android Emulator (optional)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm start
   ```

4. Scan the QR code with Expo Go app to test on your device

### Testing on Device

1. Install **Expo Go** from App Store (iOS) or Play Store (Android)
2. Run `pnpm start` in the project directory
3. Scan the QR code displayed in the terminal
4. The app will load on your device

## Features Implementation Status

### ✅ Completed
- Custom app branding and logo
- All 6 main navigation tabs (Dashboard, Agents, Teams, Projects, Analytics, Settings)
- Dashboard with metrics and activity feed
- Agents list with search and filtering
- Agent detail screen with full metrics
- Create agent flow with type selection
- Teams list with member avatars
- Team detail screen with member management
- Create team flow
- Projects list with status filtering and progress
- Project detail screen with pipeline visualization
- Create project flow with tech stack selection
- Analytics dashboard with leaderboards and system health
- Settings screen with preferences and configuration
- Haptic feedback on all interactions
- Smooth animations and transitions
- Loading skeleton screens
- Status badges and progress indicators
- Local data persistence with AsyncStorage
- Pull-to-refresh on all lists
- Empty states for all screens
- Modal navigation for create flows
- Stack navigation for detail screens

### ✅ Recently Added
- **Backend Integration**: Full tRPC API with MySQL database
- **Cross-Device Sync**: Real-time data synchronization
- **Export & Reporting**: CSV export for all data types
- **Swipe Actions**: Swipe-to-delete and swipe-to-edit on lists
- **Haptic Feedback**: Premium tactile feedback throughout

### 🚧 Future Enhancements
- Push notifications for critical events
- Advanced search across all entities
- Agent configuration interface for fine-tuning
- Team collaboration features (chat, file sharing)
- Code repository integration (GitHub, GitLab)
- CI/CD pipeline visualization
- Performance monitoring and alerts

## Data Model

### Agent
- ID, name, type, status
- Current task, tasks completed, success rate
- Uptime, last active timestamp
- Capabilities array, AI model
- Created date

### Team
- ID, name, description
- Members array with roles
- Active projects count, success rate
- Created date

### Project
- ID, name, description, status
- Progress percentage (0-100)
- Technology stack array
- Assigned agents and team
- Repository URL, deployment URL
- Quality score, timestamps

### Activity
- ID, type (agent/team/project)
- Title, description, timestamp
- Status (success/warning/error/info)

## Storage

The app uses **AsyncStorage** for local data persistence:

- Agents stored at `@agentic/agents`
- Teams stored at `@agentic/teams`
- Projects stored at `@agentic/projects`
- Activities stored at `@agentic/activities`

Data is initialized with mock data on first launch and persists across app restarts.

## Design Assets

- **App Icon**: Custom-generated neural network visualization
- **Color Scheme**: Electric Blue and Cyan gradient on dark background
- **Typography**: iOS system fonts with clear hierarchy
- **Icons**: SF Symbols (iOS) / Material Icons (Android)

## Performance Optimizations

- FlatList for efficient list rendering
- Memoized components to prevent unnecessary re-renders
- StyleSheet.create for optimized styles
- Lazy loading for large datasets
- Optimistic UI updates for instant feedback

## Accessibility

- VoiceOver/TalkBack support
- Dynamic Type support for text scaling
- High contrast mode compatibility
- Minimum 44pt touch targets
- Clear focus indicators

## Contributing

This is an enterprise application developed for managing AI agent orchestration. For feature requests or bug reports, please contact the development team.

## License

Proprietary - All rights reserved

## Support

For technical support or questions, please refer to the in-app help section or contact your system administrator.

---

**Built with ❤️ for the future of AI-powered software development**
