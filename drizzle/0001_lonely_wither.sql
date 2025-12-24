CREATE TABLE `activities` (
	`id` varchar(36) NOT NULL,
	`userId` int NOT NULL,
	`type` enum('agent','team','project','system') NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`status` enum('success','error','warning','info') NOT NULL,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activities_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `agents` (
	`id` varchar(36) NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`type` enum('devops','frontend','backend','fullstack','qa','architect') NOT NULL,
	`status` enum('active','idle','error','offline') NOT NULL DEFAULT 'idle',
	`currentTask` text,
	`tasksCompleted` int NOT NULL DEFAULT 0,
	`successRate` int NOT NULL DEFAULT 100,
	`uptime` int NOT NULL DEFAULT 0,
	`lastActive` timestamp NOT NULL DEFAULT (now()),
	`capabilities` text NOT NULL,
	`model` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `agents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `projects` (
	`id` varchar(36) NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`status` enum('planning','generating','deploying','deployed','failed') NOT NULL DEFAULT 'planning',
	`progress` int NOT NULL DEFAULT 0,
	`techStack` text NOT NULL,
	`assignedAgents` text NOT NULL,
	`assignedTeam` varchar(36),
	`repositoryUrl` text,
	`deploymentUrl` text,
	`qualityScore` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `projects_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `teams` (
	`id` varchar(36) NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`members` text NOT NULL,
	`activeProjects` int NOT NULL DEFAULT 0,
	`successRate` int NOT NULL DEFAULT 100,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `teams_id` PRIMARY KEY(`id`)
);
