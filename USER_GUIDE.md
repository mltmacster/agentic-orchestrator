# Agentic Orchestrator - Comprehensive User Guide

**Version 1.0** | **Last Updated: December 2024** | **Author: Manus AI**

---

## Table of Contents

1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Dashboard Overview](#dashboard-overview)
4. [Agent Management](#agent-management)
5. [Team Coordination](#team-coordination)
6. [Project Generation](#project-generation)
7. [Analytics & Monitoring](#analytics--monitoring)
8. [Settings & Configuration](#settings--configuration)
9. [Advanced Features](#advanced-features)
10. [Best Practices & Use Cases](#best-practices--use-cases)
11. [Design Rationale](#design-rationale)
12. [Troubleshooting](#troubleshooting)

---

## Introduction

### What is Agentic Orchestrator?

Agentic Orchestrator is an enterprise-grade mobile application designed to manage autonomous AI agents that coordinate DevOps and Development teams to generate high-quality applications. The platform provides a unified interface for monitoring agent performance, organizing teams, tracking project generation pipelines, and analyzing system-wide metrics.

### Who Should Use This App?

This application is designed for engineering managers, DevOps leads, technical directors, and anyone responsible for coordinating AI-powered development workflows in enterprise environments. Whether you manage a team of five agents or fifty, Agentic Orchestrator provides the visibility and control needed to ensure optimal performance.

### Key Value Propositions

The application addresses three critical challenges in AI-powered software development. First, it provides **real-time visibility** into agent status, task progress, and performance metrics, eliminating the need to check multiple dashboards or log files. Second, it enables **efficient team coordination** by organizing agents into specialized teams with clear role assignments and success tracking. Third, it streamlines **project oversight** by consolidating deployment pipelines, quality scores, and repository links into a single, mobile-accessible interface.

---

## Getting Started

### Installation & Setup

The application is built with Expo and can be accessed in multiple ways depending on your testing environment. For mobile device testing, install the **Expo Go** app from the App Store (iOS) or Google Play Store (Android). Once installed, launch the development server by running `pnpm start` in the project directory, then scan the displayed QR code with your device camera (iOS) or within the Expo Go app (Android). The application will load directly on your device with hot-reloading enabled for instant updates.

For simulator testing, you can use Xcode Simulator for iOS or Android Studio Emulator for Android. After starting the development server with `pnpm start`, press `i` for iOS simulator or `a` for Android emulator. The app will build and launch automatically in your chosen simulator environment.

### First Launch Experience

When you first open Agentic Orchestrator, the application initializes with sample data to demonstrate its capabilities. You will see five pre-configured agents (DevOps Alpha, Frontend Beta, Backend Gamma, Full Stack Delta, and QA Epsilon), two teams (Core Infrastructure and Product Development), and three projects at various stages of completion. This sample data allows you to explore all features immediately without manual setup.

The dashboard displays aggregate metrics showing 5 active agents, 1,425 completed tasks, and a 98% success rate. The recent activity feed shows simulated events from the past 30 minutes, including deployment completions, task assignments, and system notifications. All data persists locally using AsyncStorage, so your changes remain intact across app restarts.

### Navigation Structure

The application uses a bottom tab navigation pattern following iOS Human Interface Guidelines. Six primary tabs provide access to all major features: **Dashboard** (home overview), **Agents** (agent library), **Teams** (team management), **Projects** (project tracking), **Analytics** (performance metrics), and **Settings** (configuration). Each tab is represented by a clear icon and label, with the active tab highlighted in Electric Blue (#0A84FF).

From any list view (Agents, Teams, or Projects), tapping an item navigates to its detail screen where you can view comprehensive information and perform actions. Modal screens appear for creation flows (Create Agent, Create Team, Create Project), sliding up from the bottom with a dismiss gesture. This navigation hierarchy ensures you can always return to the main view with a single tap.

---

## Dashboard Overview

### Understanding the Dashboard

The Dashboard serves as your command center, providing an at-a-glance view of system health and recent activity. It is designed to answer three critical questions within seconds: **How many agents are currently working?** **What is the overall system performance?** and **What happened recently that requires my attention?**

### Metric Cards

Three metric cards occupy the top section of the dashboard, each displaying a key performance indicator with trend information. The **Active Agents** card shows the current count of agents in "active" status (currently working on tasks), with a green indicator showing the change from the previous period. The **Total Tasks** card displays the cumulative number of completed tasks across all agents, providing a sense of overall system throughput. The **Success Rate** card shows the percentage of tasks completed without errors, with a red indicator if the rate has decreased.

**Why we designed it this way:** Research in dashboard design shows that users make decisions based on trends, not just absolute numbers. By including delta indicators (+2, +47, -0.2%), we enable quick assessment of whether metrics are improving or declining. The three-card layout follows the "rule of three" in visual design, which helps users process information without cognitive overload.

### Active Agents Section

Below the metrics, a horizontal scrollable section displays cards for agents currently in "active" status. Each card shows the agent name, current task description, tasks completed count, and success rate percentage. A green "Active" badge appears in the top-right corner to reinforce status at a glance.

**Use Case Example:** You arrive at the office and open the app. The Active Agents section immediately shows that "DevOps Alpha" is deploying microservices to production (247 tasks, 98.5% success) and "Frontend Beta" is building responsive UI components (189 tasks, 96.2% success). Without clicking anything, you know exactly what your agents are working on and whether they are performing well.

**Why we designed it this way:** Horizontal scrolling allows us to display rich information for each agent without truncating content. This pattern is familiar from iOS App Store and Apple Music, making it immediately intuitive for users. The "See All" button provides a clear path to the full agent list when needed.

### Recent Activity Feed

The bottom section displays a chronological feed of recent events across all agents, teams, and projects. Each activity item includes a colored status indicator (blue for info, green for success, yellow for warning, red for error), a title, a description, and a timestamp. Activities are grouped by recency, with the most recent appearing at the top.

**Use Case Example:** You notice a green "Success" activity showing "DevOps Alpha completed task" with the description "Successfully deployed microservices to AWS" from 10 minutes ago. This confirms that the deployment you initiated earlier has completed successfully without requiring you to check logs or external monitoring tools.

**Why we designed it this way:** The activity feed follows the "timeline" pattern popularized by social media apps, which users already understand intuitively. Color-coded status indicators enable rapid scanning—you can identify errors (red) instantly without reading every item. Timestamps use relative time ("5m ago", "10m ago") rather than absolute times because users care more about recency than exact clock times when monitoring real-time systems.

---

## Agent Management

### Viewing All Agents

The Agents tab displays a comprehensive list of all agents in your system, regardless of status. Each agent card shows the agent name, type (DevOps, Frontend, Backend, Full Stack, QA, Architect), current status badge, current task (if active), and key metrics (tasks completed, success rate). A search bar at the top allows filtering by agent name or type.

### Agent Status Indicators

Agents can have four possible statuses, each represented by a colored badge. **Active** (green) indicates the agent is currently executing a task. **Idle** (gray) means the agent is online and available but not currently assigned work. **Error** (red) signals that the agent encountered a failure and may require intervention. **Offline** (dark gray) indicates the agent is not currently connected to the system.

**Why we designed it this way:** Color-coded status badges leverage universal design patterns—green for good, red for bad, gray for neutral. This allows users to assess agent health through peripheral vision without reading text labels. The badges are positioned consistently in the top-right corner of each card, creating a predictable visual pattern.

### Creating a New Agent

To create a new agent, tap the blue floating action button (+) in the bottom-right corner of the Agents screen. A modal slides up presenting a multi-step creation form. First, enter the agent name (e.g., "Backend Charlie"). Second, select the agent type from six options: DevOps (infrastructure and deployment), Frontend (UI and client-side), Backend (APIs and server-side), Full Stack (end-to-end development), QA (testing and quality assurance), or Architect (system design and planning). Third, choose the AI model powering the agent (e.g., "GPT-4", "Claude 3", "Gemini Pro"). Fourth, select capabilities from a checklist (e.g., "Docker", "Kubernetes", "CI/CD", "Monitoring"). Finally, tap "Create Agent" to save.

**Use Case Example:** Your team is launching a new microservices project that requires heavy Kubernetes orchestration. You create a new agent named "DevOps Kappa", select the DevOps type, choose the GPT-4 model for its strong reasoning capabilities, and check capabilities including "Kubernetes", "Docker", "Terraform", and "AWS". The agent is immediately available in your agent library and can be assigned to projects.

**Why we designed it this way:** The modal presentation keeps users in context—they can see the agent list behind the modal, reinforcing that they are adding to that list. The multi-step form breaks down complex input into digestible sections, reducing cognitive load. Capability selection uses checkboxes rather than free text because it ensures consistency and enables filtering later.

### Viewing Agent Details

Tapping any agent card navigates to the Agent Detail screen, which displays comprehensive information organized into sections. The header shows the agent name, type, status badge, and action buttons (Edit, Delete). The **Overview** section displays current task, tasks completed, success rate, uptime hours, and last active timestamp. The **Capabilities** section lists all enabled capabilities as tags. The **Performance** section shows a line chart of success rate over time. The **Recent Tasks** section displays the last 10 completed tasks with timestamps and outcomes.

**Use Case Example:** You notice "Backend Gamma" has a 92% success rate, which is lower than your 95% threshold. You tap the agent card to view details and see that the Performance chart shows a decline starting three days ago. Scrolling to Recent Tasks, you notice several failures related to database connection timeouts. This insight prompts you to investigate database performance rather than the agent configuration itself.

**Why we designed it this way:** The detail screen follows the "progressive disclosure" principle—essential information appears first (overview), with deeper details available through scrolling. The performance chart provides visual trend analysis, which is easier to interpret than raw numbers. Recent tasks are limited to 10 items to prevent overwhelming users while still providing enough context for troubleshooting.

### Editing and Deleting Agents

From the Agent Detail screen, tap the "Edit" button in the top-right corner to modify agent properties. The edit form pre-fills with current values, allowing you to change the name, status, or capabilities. Tap "Save Changes" to update the agent. To delete an agent, either tap the "Delete" button on the detail screen or swipe left on the agent card in the list view and tap the red "Delete" button. A confirmation dialog appears asking "Are you sure you want to delete [Agent Name]?" to prevent accidental deletions.

**Why we designed it this way:** Swipe-to-delete is a standard iOS pattern that users expect in list views. However, we also provide a delete button on the detail screen for users who prefer tapping over swiping. The confirmation dialog prevents catastrophic mistakes—deleting an agent could disrupt active projects, so we require explicit confirmation.

---

## Team Coordination

### Understanding Teams

Teams are collections of agents organized by project or functional area. Each team has a name, description, member list with roles, active project count, and success rate. Teams enable you to assign multiple agents to a project as a cohesive unit rather than individually, streamlining project setup and improving coordination.

### Viewing All Teams

The Teams tab displays a grid of team cards, each showing the team name, member count, active projects, and success rate. Member avatars appear as colored circles with initials, providing a visual representation of team composition. Tapping any team card navigates to the Team Detail screen.

**Use Case Example:** You have two teams: "Core Infrastructure" (3 members, 2 active projects, 96% success) and "Product Development" (4 members, 1 active project, 94% success). The grid layout allows you to compare team performance at a glance and identify which team might need additional resources or attention.

### Creating a New Team

Tap the blue floating action button (+) on the Teams screen to open the Create Team modal. Enter the team name (e.g., "Mobile Development"), provide a description (e.g., "iOS and Android app development"), and add members by selecting agents from your agent library. For each member, assign a role: Lead (team leader), Senior (experienced contributor), Mid (intermediate contributor), or Junior (learning contributor). Tap "Create Team" to save.

**Why we designed it this way:** Role assignment is critical for team coordination because it establishes hierarchy and responsibility. By requiring role selection during team creation, we ensure teams are properly structured from the start. The agent selection interface uses checkboxes with search, making it easy to find and add specific agents even in large agent libraries.

### Team Detail Screen

The Team Detail screen displays comprehensive team information organized into sections. The header shows team name, description, and action buttons. The **Members** section lists all team members with their roles, agent types, and individual success rates. The **Active Projects** section shows projects currently assigned to this team with progress indicators. The **Performance** section displays team-level metrics including total tasks completed, average success rate, and uptime. The **Activity** section shows recent events related to this team.

**Use Case Example:** You open the "Core Infrastructure" team detail screen and see three members: "DevOps Alpha" (Lead, 98.5% success), "Backend Gamma" (Senior, 92% success), and "Architect Zeta" (Mid, 95% success). The Active Projects section shows two projects: "E-Commerce Platform" (75% complete) and "Payment Gateway" (40% complete). This view helps you understand team capacity and whether you should assign additional projects or wait for current work to complete.

### Managing Team Members

From the Team Detail screen, tap "Edit Team" to modify team composition. You can add new members, remove existing members, or change member roles. Changes save immediately and are reflected in the team's success rate calculation (weighted average of member success rates based on role).

**Why we designed it this way:** Team performance is directly tied to member performance, so we calculate team success rate dynamically rather than storing it as a static value. This ensures the metric always reflects current reality. Role-based weighting (Lead contributions count more than Junior contributions) aligns with real-world team dynamics where senior members typically handle more critical tasks.

---

## Project Generation

### Understanding Projects

Projects represent applications being generated by your AI agents. Each project has a name, description, status (Planning, Generating, Deploying, Deployed, Failed), progress percentage, technology stack, assigned agents, assigned team, repository URL, deployment URL, and quality score. Projects move through a lifecycle from planning to deployment, with agents and teams performing work at each stage.

### Viewing All Projects

The Projects tab displays a list of project cards with filtering options. At the top, a segmented control allows filtering by status: All, Planning, Generating, Deploying, Deployed, or Failed. Each project card shows the project name, status badge, progress ring (circular indicator showing percentage complete), description, technology stack tags (first 4 technologies with "+X more" if applicable), assigned agents count, assigned team name, and last updated timestamp.

**Use Case Example:** You filter projects to "Deploying" status and see one project: "E-Commerce Platform" at 85% progress with React, Node.js, PostgreSQL, and Redis in its tech stack. The card shows 3 assigned agents and the "Core Infrastructure" team. This tells you exactly which projects are in the critical deployment phase and who is responsible for them.

**Why we designed it this way:** Status filtering is essential because users rarely need to see all projects simultaneously—they typically focus on a specific stage (e.g., checking if any deployments failed overnight). The progress ring provides an immediate visual indicator of completion, which is faster to interpret than reading a percentage number. Technology stack tags help users quickly identify project types without reading full descriptions.

### Creating a New Project

Tap the blue floating action button (+) on the Projects screen to open the Create Project modal. The form includes several sections. First, enter the project name (e.g., "Customer Portal") and description (e.g., "Self-service portal for customer account management"). Second, select the technology stack by checking technologies from categories: Frontend (React, Vue, Angular), Backend (Node.js, Python, Java), Database (PostgreSQL, MongoDB, Redis), and Infrastructure (Docker, Kubernetes, AWS). Third, assign agents by selecting from your agent library—the interface suggests agents based on the selected tech stack (e.g., if you select React, Frontend agents appear first). Fourth, optionally assign a team to coordinate the agents. Finally, tap "Create Project" to initialize the project in Planning status.

**Use Case Example:** You need to build an internal analytics dashboard. You create a project named "Analytics Dashboard", select React and TypeScript for frontend, Python and FastAPI for backend, and PostgreSQL for database. You assign "Frontend Beta" and "Backend Gamma" agents, then assign the "Product Development" team to coordinate. The project appears in your project list immediately with 0% progress and Planning status.

**Why we designed it this way:** Technology stack selection uses checkboxes organized by category because it provides structure while allowing flexibility—users can select any combination of technologies. Agent suggestions based on tech stack reduce cognitive load by surfacing relevant agents first. Team assignment is optional because some projects may be small enough for individual agents without team coordination overhead.

### Project Detail Screen

The Project Detail screen displays comprehensive project information organized into sections. The header shows project name, status badge, progress ring, and action buttons. The **Overview** section displays description, technology stack (all tags), repository URL (tappable link), deployment URL (tappable link), and quality score. The **Team & Agents** section lists the assigned team (if any) and all assigned agents with their roles and current tasks. The **Pipeline** section shows a visual representation of the generation pipeline with stages: Planning → Generating → Testing → Deploying → Deployed. Each stage shows completion status and timestamp. The **Activity** section displays recent events related to this project.

**Use Case Example:** You open the "E-Commerce Platform" project detail screen and see it is in Deploying status at 85% progress. The Pipeline section shows Planning (completed 3 days ago), Generating (completed 2 days ago), Testing (completed 1 day ago), and Deploying (in progress, started 2 hours ago). The Team & Agents section shows the "Core Infrastructure" team with "DevOps Alpha" currently working on "Configuring load balancer" and "Backend Gamma" working on "Database migration". This comprehensive view allows you to understand exactly where the project stands and what work is happening right now.

**Why we designed it this way:** The pipeline visualization provides a clear mental model of project progression, which is easier to understand than a simple status label. Showing timestamps for each stage helps users estimate completion times based on historical velocity. The Team & Agents section includes current tasks because users often need to know not just who is assigned, but what they are actively working on.

### Monitoring Project Progress

Project progress updates automatically as agents complete tasks. You can manually refresh the project list by pulling down (pull-to-refresh gesture) to fetch the latest data. The progress ring on each project card provides an immediate visual indicator of completion. Projects in Failed status display a red badge and show error details in the Activity section of the detail screen.

**Use Case Example:** You check the Projects tab in the morning and see "Payment Gateway" has moved from Generating (60% progress) to Testing (75% progress) overnight. The progress ring visually confirms this advancement. You tap the project card to view details and see that "QA Epsilon" completed 15 test cases with 14 passes and 1 failure. This prompts you to investigate the failing test before proceeding to deployment.

**Why we designed it this way:** Automatic progress updates reduce manual work—users should not need to refresh constantly to see changes. The progress ring uses color gradients (blue to cyan) to create visual interest and reinforce the brand identity. Failed projects are highlighted prominently because they require immediate attention, following the "errors first" principle in monitoring interfaces.

---

## Analytics & Monitoring

### Analytics Dashboard Overview

The Analytics tab provides system-wide performance metrics and insights. The screen is organized into sections: **System Metrics** (top-level KPIs), **Agent Performance** (leaderboard and charts), **Team Performance** (comparison and trends), **Project Status** (distribution and completion rates), and **System Health** (resource usage and uptime).

### System Metrics

Four metric cards display key performance indicators. **Total Agents** shows the count of all agents regardless of status. **Active Tasks** shows the number of tasks currently in progress across all agents. **Avg Success Rate** shows the mean success rate across all agents. **System Uptime** shows the percentage of time the system has been operational in the current period.

**Why we designed it this way:** System-level metrics provide context for interpreting individual agent or team performance. For example, a single agent with 90% success rate might seem concerning, but if the system average is 88%, that agent is actually performing above average. Uptime is critical for enterprise systems where downtime directly impacts productivity.

### Agent Performance Leaderboard

A ranked list displays the top 10 agents by success rate, showing agent name, type, success rate percentage, and tasks completed. The top 3 agents are highlighted with gold, silver, and bronze badges to gamify performance and encourage healthy competition.

**Use Case Example:** You open the Analytics tab and see "DevOps Alpha" at the top of the leaderboard with 98.5% success rate and 247 completed tasks. "QA Epsilon" ranks second with 97.8% success rate but only 156 tasks. This suggests "QA Epsilon" is highly reliable but underutilized—you might consider assigning more projects to this agent to increase throughput while maintaining quality.

**Why we designed it this way:** Leaderboards leverage social comparison psychology to drive performance improvement. By highlighting top performers, we create aspirational targets for other agents (and by extension, the teams managing them). The inclusion of tasks completed prevents gaming the system—an agent with 100% success rate but only 5 completed tasks is less valuable than one with 98% success rate and 500 completed tasks.

### Team Performance Comparison

A bar chart compares teams by success rate, with each bar color-coded by team. Tapping a bar drills down into team-specific metrics. Below the chart, a table lists all teams with columns for team name, members count, active projects, success rate, and total tasks completed.

**Use Case Example:** The bar chart shows "Core Infrastructure" team at 96% success rate and "Product Development" team at 94% success rate. While the difference is small, you notice "Product Development" has completed significantly more tasks (850 vs 620). This suggests "Product Development" is handling higher volume with slightly lower quality, which might be acceptable depending on project priorities.

**Why we designed it this way:** Bar charts are ideal for comparing discrete entities (teams) on a single metric (success rate). The table provides additional context that would clutter the chart if included. This "chart + table" pattern is common in business intelligence tools because it balances visual impact with detailed data access.

### Project Status Distribution

A donut chart shows the distribution of projects across statuses: Planning, Generating, Deploying, Deployed, and Failed. Each segment is color-coded (blue for Planning, cyan for Generating, yellow for Deploying, green for Deployed, red for Failed). The center of the donut displays the total project count.

**Use Case Example:** The donut chart shows 40% of projects in Deployed status (green), 30% in Generating (cyan), 20% in Deploying (yellow), 5% in Planning (blue), and 5% in Failed (red). The small Failed segment is reassuring, but the large Generating segment suggests a potential bottleneck—projects are accumulating in the generation phase rather than moving to deployment.

**Why we designed it this way:** Donut charts effectively show part-to-whole relationships, making it easy to see what percentage of projects are in each status. The color coding aligns with status badges throughout the app, creating visual consistency. The center total provides context for interpreting percentages—5% failed is very different if you have 20 projects versus 200 projects.

### Exporting Analytics Data

Tap the "Export" button in the top-right corner of the Analytics screen to open an export menu with options: **Export CSV** (all analytics data in comma-separated format) or **Export PDF** (formatted report with charts and tables). After selecting an option, the system generates the file and presents a share sheet allowing you to save to Files, email, or share via other apps.

**Use Case Example:** Your executive team requests a monthly performance report. You tap "Export PDF" on the Analytics screen, which generates a 5-page report including system metrics, agent leaderboard, team comparison chart, project status distribution, and a summary of key insights. You share the PDF via email directly from the app without needing to manually compile data from multiple sources.

**Why we designed it this way:** Export functionality is essential for enterprise applications because data often needs to be shared with stakeholders who do not have app access. CSV export enables further analysis in Excel or BI tools, while PDF export provides a polished, presentation-ready format. The share sheet leverages iOS native sharing capabilities, making the export process familiar and flexible.

---

## Settings & Configuration

### Settings Overview

The Settings tab provides access to app configuration, user preferences, and system information. The screen is organized into sections: **Profile**, **Preferences**, **Notifications**, **Agent Defaults**, **About**, and **Support**.

### Profile Section

Displays the current user's name, email, and role (User or Admin). If authenticated via Manus OAuth, profile information syncs automatically. A "Logout" button ends the current session and returns to the login screen.

### Preferences Section

Contains toggles for app behavior customization. **Dark Mode** switches between light and dark color schemes (Auto follows system settings). **Haptic Feedback** enables or disables tactile feedback on button presses and gestures. **Pull to Refresh** enables or disables the pull-to-refresh gesture on list views. **Animations** enables or disables transition animations (disabling improves performance on older devices).

**Why we designed it this way:** Preferences provide user control over experience without overwhelming with options. Each preference has a clear impact on app behavior, avoiding "settings for the sake of settings". The Auto option for Dark Mode respects user system preferences, which is the iOS standard.

### Notifications Section

Contains toggles for notification types. **Agent Errors** sends a notification when any agent enters Error status. **Project Deployments** sends a notification when a project completes deployment. **Task Completions** sends a notification when an agent completes a task. **System Alerts** sends a notification for system-level events (e.g., database connection lost).

**Use Case Example:** You enable "Agent Errors" and "Project Deployments" notifications but disable "Task Completions" because you do not need to be notified for every individual task. This ensures you are alerted to critical events (errors, deployments) without being overwhelmed by high-frequency notifications.

**Why we designed it this way:** Notification preferences follow the principle of "user control and freedom"—users should be able to opt into notifications rather than being forced to opt out. Granular control (per notification type) is better than a single "Enable Notifications" toggle because different users have different priorities.

### Agent Defaults Section

Contains default values used when creating new agents. **Default Model** sets the AI model pre-selected in the Create Agent form. **Default Capabilities** sets capabilities pre-checked in the Create Agent form. **Auto-Assign to Team** automatically assigns new agents to a specified team.

**Why we designed it this way:** Defaults reduce repetitive data entry when creating multiple similar agents. For example, if you are creating five DevOps agents all using GPT-4 with Kubernetes capability, setting these as defaults saves time. The settings are defaults, not restrictions—users can still change values during agent creation.

### About Section

Displays app version, build number, developer information, and links to documentation. A "Check for Updates" button checks if a newer version is available on the Expo server.

### Support Section

Contains links to help resources: **User Guide** (this document), **Report a Bug** (opens email to support), **Feature Request** (opens email to product team), and **Privacy Policy** (opens web view).

---

## Advanced Features

### Swipe Actions

On any list view (Agents, Teams, Projects), swipe left on an item to reveal action buttons. A red "Delete" button appears, allowing quick deletion without navigating to the detail screen. Tapping "Delete" shows a confirmation dialog to prevent accidental deletions. On the Agents list, swiping left also reveals a blue "Edit" button for quick access to the edit form.

**Why we designed it this way:** Swipe actions are a standard iOS pattern that power users expect and appreciate. They provide shortcuts for common actions without cluttering the interface with visible buttons. The confirmation dialog for delete actions balances speed with safety.

### Haptic Feedback

The app provides tactile feedback for key interactions. A light tap feedback occurs when pressing buttons or selecting items. A medium impact feedback occurs when completing actions (e.g., creating an agent). A success notification feedback occurs when operations complete successfully. An error notification feedback occurs when operations fail.

**Why we designed it this way:** Haptic feedback creates a more premium, physical feel to digital interactions. It provides confirmation that actions were registered, which is especially important on mobile devices where visual feedback might be missed. The varied feedback types (light, medium, success, error) communicate different meanings through touch, creating a richer interaction model.

### Pull to Refresh

On any list view, pull down from the top to refresh data. A loading spinner appears during the refresh operation. This gesture works on Dashboard (refreshes metrics and activity), Agents (refreshes agent list), Teams (refreshes team list), Projects (refreshes project list), and Analytics (refreshes metrics and charts).

**Why we designed it this way:** Pull-to-refresh is a universal mobile pattern that users understand intuitively. It gives users control over data freshness without requiring an explicit "Refresh" button that would consume screen space. The gesture is particularly useful when users suspect data is stale or want to check for updates immediately.

### Search and Filtering

The Agents tab includes a search bar that filters agents by name or type in real-time as you type. The Projects tab includes a segmented control that filters projects by status (All, Planning, Generating, Deploying, Deployed, Failed). These filters persist during your session but reset when you close the app.

**Why we designed it this way:** Search and filtering are essential for managing large datasets. Real-time search (filtering as you type) provides immediate feedback and feels responsive. Status filtering on projects is particularly important because users often focus on specific stages (e.g., checking for failed deployments in the morning).

### Offline Support

The app stores all data locally using AsyncStorage, enabling full functionality without an internet connection. When offline, you can view all agents, teams, and projects, create new items, edit existing items, and delete items. Changes sync to the backend automatically when connectivity is restored.

**Why we designed it this way:** Mobile devices frequently experience connectivity issues (elevators, basements, airplane mode). Offline support ensures users can continue working regardless of network conditions. The automatic sync on reconnection means users do not need to manually trigger uploads or worry about data loss.

---

## Best Practices & Use Cases

### Use Case 1: Morning Check-In Routine

**Scenario:** You are an engineering manager responsible for overseeing 10 AI agents working on 5 concurrent projects. Every morning, you want to quickly assess system health and identify any issues that arose overnight.

**Best Practice Workflow:**

1. Open the app and view the Dashboard. Check the three metric cards—if Active Agents is lower than expected, investigate why agents are idle. If Success Rate has decreased (red delta), scroll to Recent Activity to identify errors.

2. Scroll through the Active Agents section to see what each agent is currently working on. Verify that tasks align with project priorities.

3. Scroll through the Recent Activity feed looking for red (error) or yellow (warning) items. Tap any concerning items to view details.

4. Navigate to the Projects tab and filter to "Failed" status. If any projects appear, tap them to view error details and assign resolution tasks.

5. Navigate to the Analytics tab and review the Agent Performance leaderboard. Note any agents with declining success rates for follow-up investigation.

This routine takes approximately 2-3 minutes and provides comprehensive visibility into system health without requiring desktop access or multiple tools.

### Use Case 2: Launching a New Project

**Scenario:** Your product team has approved a new customer-facing web application. You need to assemble a team of agents, configure the project, and initiate development.

**Best Practice Workflow:**

1. Navigate to the Teams tab and tap the "+" button to create a new team. Name it "Customer Portal Team", add a description, and select agents: one Frontend agent (Lead role), one Backend agent (Senior role), one DevOps agent (Mid role), and one QA agent (Mid role). Save the team.

2. Navigate to the Projects tab and tap the "+" button to create a new project. Name it "Customer Portal", add a description, and select the technology stack: React, TypeScript, Node.js, Express, PostgreSQL, Docker, AWS. Assign the "Customer Portal Team" you just created. Save the project.

3. The project appears in your project list with Planning status at 0% progress. Over the next hours and days, agents will automatically progress through stages: Planning → Generating → Testing → Deploying → Deployed. You can monitor progress from the Projects tab or the project detail screen.

4. If any agent encounters errors during development, you will receive a notification (if enabled) and see the error in the Recent Activity feed. You can then investigate and reassign tasks as needed.

### Use Case 3: Troubleshooting Agent Performance Issues

**Scenario:** You notice "Backend Gamma" has a success rate of 88%, significantly lower than your team average of 95%. You need to diagnose the issue and take corrective action.

**Best Practice Workflow:**

1. Navigate to the Agents tab and tap "Backend Gamma" to view the agent detail screen.

2. Review the Performance section to see when the success rate began declining. If the chart shows a sudden drop, the issue likely relates to a specific event (e.g., a new project assignment, a model update). If the chart shows gradual decline, the issue might be systemic (e.g., increasing task complexity).

3. Scroll to the Recent Tasks section and look for patterns in failures. If multiple failures relate to the same type of task (e.g., "Database migration"), the agent may lack the necessary capabilities or the task may be too complex.

4. Based on your diagnosis, take corrective action. If the agent lacks capabilities, tap "Edit" and add the missing capabilities. If the agent is overwhelmed, reduce its project assignments. If the issue is task complexity, consider assigning a more experienced agent (e.g., a Senior or Lead role) to assist.

5. Monitor the agent's success rate over the next few days to verify the corrective action was effective.

### Use Case 4: Generating Executive Reports

**Scenario:** Your executive team requests a monthly report on AI agent performance, including key metrics, trends, and recommendations. You need to compile this report quickly without manually extracting data from multiple sources.

**Best Practice Workflow:**

1. Navigate to the Analytics tab at the end of the month.

2. Review the System Metrics to identify headline numbers for the report (e.g., "Our 15 AI agents completed 4,200 tasks this month with a 96% success rate").

3. Review the Agent Performance leaderboard to identify top performers and underperformers. Note any significant changes from the previous month.

4. Review the Team Performance comparison to identify which teams are excelling and which may need additional resources or training.

5. Review the Project Status distribution to assess project pipeline health. A large percentage in Deployed status indicates strong delivery velocity. A large percentage in Failed status indicates quality issues.

6. Tap the "Export PDF" button to generate a formatted report including all charts and metrics. The PDF includes a summary section with automatically generated insights based on the data.

7. Share the PDF via email directly from the app. Add a brief narrative summary highlighting key findings and recommendations.

This workflow takes approximately 10-15 minutes and produces a professional, data-driven report suitable for executive audiences.

### Use Case 5: Scaling Your Agent Fleet

**Scenario:** Your organization is expanding AI agent usage from 5 agents to 20 agents. You need to onboard new agents efficiently while maintaining performance standards.

**Best Practice Workflow:**

1. Navigate to the Settings tab and configure Agent Defaults. Set the Default Model to your organization's standard (e.g., "GPT-4"), set Default Capabilities to your baseline requirements (e.g., "Docker", "Git", "CI/CD"), and enable Auto-Assign to Team if you have a training team.

2. Navigate to the Agents tab and tap the "+" button to create the first new agent. Because of your configured defaults, the form pre-fills with your standard settings, reducing data entry time. Adjust the agent name and type as needed, then save.

3. Repeat step 2 for each new agent. With defaults configured, creating each agent takes approximately 30 seconds instead of 2-3 minutes.

4. As new agents complete their first tasks, monitor their success rates closely. New agents often have lower initial success rates as they learn your organization's patterns and requirements. If a new agent's success rate remains below 90% after 50 tasks, investigate and provide additional configuration or capability assignments.

5. After 30 days, review the Analytics tab to compare new agent performance against established agents. Identify top performers among new agents and consider promoting them to more complex projects.

---

## Design Rationale

### Why We Built a Mobile-First Application

Enterprise software has traditionally been desktop-focused, assuming users sit at computers during work hours. However, modern engineering managers and technical leaders are increasingly mobile—attending meetings, traveling between offices, working remotely, or simply preferring to check systems from their phones during commute or downtime. A mobile-first approach ensures the application is accessible whenever and wherever users need it, without requiring them to open a laptop or access a VPN.

Mobile devices also enable push notifications, which are critical for time-sensitive alerts (e.g., agent errors, deployment failures). Desktop applications rely on users actively checking dashboards, while mobile apps can proactively notify users of issues requiring immediate attention. This shift from "pull" (user checks dashboard) to "push" (app notifies user) dramatically reduces response times for critical incidents.

### Why We Followed iOS Human Interface Guidelines

Consistency with platform conventions reduces cognitive load and accelerates user adoption. When users open Agentic Orchestrator, they immediately recognize familiar patterns: bottom tab navigation, swipe-to-delete, pull-to-refresh, modal presentations. This familiarity means users can focus on learning the domain (agent management, project tracking) rather than learning the interface.

iOS Human Interface Guidelines also embody decades of user experience research by Apple's design team. By following these guidelines, we benefit from that research without needing to conduct our own usability studies. For example, the guideline that touch targets should be at least 44pt × 44pt is based on research into average finger size and motor control—following this guideline ensures our app is usable for the vast majority of users.

### Why We Used a Bottom Tab Navigation Pattern

Bottom tab navigation places primary navigation controls in the "thumb zone"—the area of the screen easily reachable with one-handed use. This is critical for mobile applications because users often hold phones with one hand while using the other hand for tasks (holding coffee, carrying bags, steadying themselves on public transit). Top navigation bars require users to stretch their thumb or use two hands, which is less ergonomic.

The six-tab structure (Dashboard, Agents, Teams, Projects, Analytics, Settings) maps directly to the application's information architecture. Each tab represents a distinct domain with minimal overlap, reducing confusion about where to find specific information. The tab icons use universal symbols (house for Dashboard, person for Agents, people for Teams, folder for Projects, chart for Analytics, gear for Settings) that transcend language barriers.

### Why We Used Electric Blue and Cyan as Primary Colors

Color choice in enterprise applications is not merely aesthetic—it communicates brand identity and affects user perception of quality and reliability. Electric Blue (#0A84FF) is the iOS system blue, which creates subconscious association with native iOS apps and reinforces the "this feels like a first-party app" impression. Cyan (#64D2FF) provides a complementary accent that adds visual interest without clashing.

Blue is also psychologically associated with trust, stability, and professionalism—critical attributes for enterprise software managing mission-critical AI systems. The gradient from Electric Blue to Cyan creates visual depth and modernity, distinguishing the app from flat, monochromatic competitors.

### Why We Used Metric Cards with Delta Indicators

Absolute numbers (e.g., "5 active agents") provide a snapshot but lack context. Delta indicators (e.g., "+2 from yesterday") provide trend information, enabling users to assess whether metrics are improving or declining. Research in data visualization shows that humans are better at detecting changes than interpreting absolute values, making delta indicators more actionable.

The color coding of deltas (green for positive, red for negative) leverages universal color associations. However, we carefully considered which direction is "positive" for each metric. For Active Agents, an increase is positive (more agents working). For Success Rate, a decrease is negative (lower quality). This context-aware coloring prevents misinterpretation.

### Why We Used Horizontal Scrolling for Active Agents

Vertical scrolling is the default pattern for list views, but horizontal scrolling serves a specific purpose in the Dashboard's Active Agents section. Horizontal scrolling creates a "carousel" effect that encourages exploration—users naturally swipe to see more items. This pattern is familiar from app stores, media libraries, and social media stories.

Horizontal scrolling also allows us to display richer information per item without truncating. Each agent card shows name, status, current task, tasks completed, and success rate—information that would require multiple lines in a vertical list. The horizontal layout creates visual separation between agents, making it easier to focus on one agent at a time.

### Why We Used a Floating Action Button for Creation

The floating action button (FAB) is a Material Design pattern that has become universal in mobile applications. It provides a persistent, highly visible button for the most common action on a screen (creating new items). The FAB's position in the bottom-right corner places it in the thumb zone for right-handed users (the majority) while remaining accessible for left-handed users.

The FAB's circular shape and elevation (shadow) make it visually distinct from other UI elements, ensuring users can always find it. The "+" icon is universally understood as "add" or "create", requiring no text label. This icon-only approach works across languages and reduces visual clutter.

### Why We Used Modal Presentations for Creation Flows

Modal presentations (screens that slide up from the bottom) signal to users that they are entering a temporary context separate from the main navigation flow. This is appropriate for creation flows because creating an agent, team, or project is a discrete task with a clear beginning (tap FAB) and end (tap Save or Cancel).

Modals also provide a psychological "safe space" for data entry. Because the main screen is visible behind the modal, users maintain context and feel confident they can dismiss the modal to return to their previous location. This reduces anxiety about "getting lost" in the app, which is common in deeply nested navigation hierarchies.

### Why We Used Swipe Actions for Quick Deletion

Swipe-to-delete is a standard iOS pattern that power users expect and appreciate. It provides a shortcut for a common destructive action (deletion) without cluttering the interface with visible delete buttons on every item. The swipe gesture also creates a sense of physicality—users feel like they are "pushing" the item off the screen, which aligns with the mental model of deletion.

However, we balance speed with safety by showing a confirmation dialog after tapping the revealed delete button. This two-step process (swipe, then tap, then confirm) prevents accidental deletions while still being faster than navigating to a detail screen, tapping a delete button, and navigating back.

### Why We Used Progress Rings Instead of Progress Bars

Progress rings (circular indicators) are more visually interesting than progress bars (linear indicators) and occupy less space. The circular shape also creates a natural focal point, drawing the eye to the progress percentage. This is particularly important in card-based layouts where multiple projects appear simultaneously—users can quickly scan progress rings to identify projects nearing completion.

Progress rings also align with the iOS design language. Apple uses progress rings in the Activity app (exercise rings) and the Health app (goal rings), making the pattern familiar to iOS users. This consistency reinforces the "native app" feel.

### Why We Used Color-Coded Status Badges

Status badges use color to communicate information at a glance, leveraging the human visual system's ability to detect color differences faster than reading text. Green (Active) signals "good", gray (Idle) signals "neutral", red (Error) signals "bad", and dark gray (Offline) signals "unavailable". These color associations are universal across cultures and industries.

The badges are positioned consistently in the top-right corner of cards, creating a predictable visual pattern. Users learn to glance at the top-right corner to assess status without reading labels. This pattern recognition reduces cognitive load and accelerates information processing.

### Why We Used a Timeline Pattern for Activity Feeds

The timeline pattern (chronological list of events with timestamps) is universally understood thanks to social media applications. Users intuitively know that the most recent items appear at the top and that scrolling down reveals older items. This familiarity eliminates the need for explanation or onboarding.

Relative timestamps ("5m ago", "10m ago") are more useful than absolute timestamps ("3:45 PM") for recent events because users care about recency, not exact times. However, for events older than 24 hours, we switch to absolute dates ("Dec 23") because relative times become less meaningful ("2 days ago" vs "3 days ago" is less actionable than "Dec 23" vs "Dec 22").

---

## Troubleshooting

### The App Is Not Loading

**Symptom:** The app displays a white screen or loading spinner indefinitely.

**Possible Causes:**
1. The development server is not running
2. Network connectivity issues
3. Cached data corruption

**Solutions:**
1. Verify the development server is running by checking the terminal where you ran `pnpm start`. You should see "Metro waiting on..." messages.
2. Check your device's network connection. Open Safari (iOS) or Chrome (Android) and verify you can load websites.
3. Close the Expo Go app completely (swipe up from app switcher) and reopen it. Scan the QR code again.
4. Clear Expo Go's cache: In Expo Go, go to Projects → Recently Opened → Long press your project → Clear Cache.
5. Restart the development server: In the terminal, press `Ctrl+C` to stop the server, then run `pnpm start` again.

### Agents Are Not Appearing in the List

**Symptom:** The Agents tab shows "No agents found" despite having created agents.

**Possible Causes:**
1. Data persistence failure
2. Search filter is active
3. AsyncStorage quota exceeded

**Solutions:**
1. Pull down on the Agents screen to refresh the list.
2. Check if the search bar contains text. Clear the search bar to show all agents.
3. Navigate to Settings → Clear Cache (if available) to reset local storage.
4. Close and reopen the app to force data reload from AsyncStorage.

### Swipe Actions Are Not Working

**Symptom:** Swiping left on list items does not reveal action buttons.

**Possible Causes:**
1. Swipe gesture is too slow or too short
2. Device does not support gesture recognizers
3. List is in edit mode

**Solutions:**
1. Swipe more quickly and with a longer motion (at least 1/3 of the screen width).
2. Verify you are swiping on the item itself, not on empty space between items.
3. Try restarting the app to reset gesture recognizers.

### Haptic Feedback Is Not Working

**Symptom:** No tactile feedback when tapping buttons or performing actions.

**Possible Causes:**
1. Haptic feedback is disabled in Settings
2. Device does not support haptics (older devices)
3. iOS system haptics are disabled

**Solutions:**
1. Navigate to Settings → Preferences and verify "Haptic Feedback" is enabled.
2. Check iOS Settings → Sounds & Haptics → System Haptics and verify it is enabled.
3. Note that haptic feedback only works on iPhone 7 and newer (devices with Taptic Engine).

### Export Is Failing

**Symptom:** Tapping "Export CSV" or "Export PDF" shows an error message.

**Possible Causes:**
1. Insufficient storage space
2. File system permissions denied
3. Sharing service unavailable

**Solutions:**
1. Check device storage: iOS Settings → General → iPhone Storage. Ensure at least 100 MB free space.
2. Grant file system permissions: When prompted "Allow Agentic Orchestrator to access files?", tap "Allow".
3. Try exporting to a different destination (e.g., email instead of Files).

### Projects Are Not Progressing

**Symptom:** Projects remain at 0% progress or stuck at a specific percentage.

**Possible Causes:**
1. No agents are assigned to the project
2. Assigned agents are in Error or Offline status
3. Backend synchronization is disabled

**Solutions:**
1. Navigate to the project detail screen and verify agents are assigned in the Team & Agents section.
2. Navigate to the Agents tab and check the status of assigned agents. If any are in Error status, investigate and resolve the errors.
3. Pull down on the Projects screen to refresh and fetch latest progress from the backend.

### Authentication Is Failing

**Symptom:** Tapping "Login" shows an error or returns to the login screen without authenticating.

**Possible Causes:**
1. OAuth callback URL is misconfigured
2. Network connectivity issues during OAuth flow
3. OAuth session expired

**Solutions:**
1. Verify you are connected to the internet during the login flow.
2. Try logging in again—OAuth sessions can expire if the flow takes too long.
3. Clear browser cookies: iOS Settings → Safari → Clear History and Website Data, then try logging in again.

### Data Is Not Syncing Across Devices

**Symptom:** Changes made on one device do not appear on another device.

**Possible Causes:**
1. Backend synchronization is not enabled
2. Devices are using different user accounts
3. Network connectivity issues

**Solutions:**
1. Verify both devices are logged in with the same user account (check Settings → Profile).
2. Pull down on any list screen to force a sync with the backend.
3. Check network connectivity on both devices.
4. Wait a few minutes—sync may be delayed if the backend is under heavy load.

---

## Conclusion

Agentic Orchestrator represents a new paradigm in enterprise AI management—bringing the power of desktop monitoring tools to mobile devices with an interface that feels native, intuitive, and delightful to use. By following iOS Human Interface Guidelines, leveraging familiar design patterns, and prioritizing user needs at every decision point, we have created an application that reduces cognitive load, accelerates workflows, and empowers users to manage complex AI systems with confidence.

This user guide has walked you through every feature, explained the reasoning behind every design decision, and provided real-world use cases to help you maximize value from the application. As you use Agentic Orchestrator in your daily workflows, you will discover additional patterns and shortcuts that work for your specific context. We encourage you to explore, experiment, and share your feedback to help us continue improving the application.

**Thank you for choosing Agentic Orchestrator. We look forward to supporting your AI-powered development journey.**

---

**Document Version:** 1.0  
**Last Updated:** December 2024  
**Author:** Manus AI  
**Contact:** For questions or feedback, please use the in-app Support section or visit [https://help.manus.im](https://help.manus.im)
