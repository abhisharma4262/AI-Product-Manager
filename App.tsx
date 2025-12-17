import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  FolderOpen, 
  Settings, 
  Plus, 
  FileText, 
  Upload, 
  Sparkles, 
  ChevronRight, 
  MoreVertical, 
  Search, 
  Bell, 
  CheckCircle2, 
  Clock, 
  File, 
  ArrowLeft,
  Save,
  Download,
  Bot,
  X,
  User,
  LogOut,
  Castle,
  BookOpen,
  Trello,
  CheckSquare,
  AlertCircle,
  Eye,
  UserPlus,
  Link,
  MessageSquare,
  Share,
  Globe,
  Calendar,
  Tag,
  CornerDownRight
} from 'lucide-react';
import { Project, ArtifactType, ProjectStatus, Artifact, ContextDocument } from './types';
import { generateArtifact } from './services/geminiService';

// --- MOCK DATA ---
const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Disney+ "Immersive Mode"',
    description: 'Syncing Philips Hue lights and mobile haptics with Disney+ content to create an immersive living room experience for key titles (Star Wars, Marvel).',
    status: ProjectStatus.IN_PROGRESS,
    updatedAt: '2 hours ago',
    members: ['https://picsum.photos/32/32?random=1', 'https://picsum.photos/32/32?random=2', 'https://picsum.photos/32/32?random=3'],
    documents: [
      { id: 'd1', name: 'Hue_Integration_Specs_v2.pdf', type: 'pdf', source: 'Upload', content: 'Latency must be under 200ms.', uploadedAt: 'Yesterday', size: '2.4 MB', relevanceScore: 98, isSelected: true },
      { 
        id: 'd2', 
        name: 'Living Room Experience Strategy 2025', 
        type: 'confluence', 
        source: 'Confluence', 
        content: `# Living Room Experience Strategy 2025

**Author:** Sarah Jenkins
**Last Updated:** Oct 24, 2024
**Status:** Approved

## 1. Executive Summary
The "Living Room" is no longer just a passive viewing environment. With the rise of smart home devices (IoT), we have an opportunity to extend the storytelling canvas beyond the bezel of the TV. "Immersive Mode" is our first step into Ambient Computing.

## 2. Strategic Pillars
*   **Immersion:** Deepen the emotional connection to content by extending the color palette of the film into the room.
*   **Synergy:** Leverage partnerships (Philips Hue, Nanoleaf) to reduce hardware friction.
*   **Accessibility:** Ensure photosensitivity settings are front-and-center.

## 3. Key Success Metrics
| Metric | Target | Notes |
| :--- | :--- | :--- |
| Engagement Time | +15% per session | Specifically for Star Wars titles |
| Feature Adoption | 5% of DAU by Q4 | Aggressive but achievable |
| NPS | >70 | For "Immersive Mode" users |

## 4. Risks & Mitigations
*   **Risk:** Latency ruining the effect.
*   **Mitigation:** Local network discovery protocol (Matter support) instead of Cloud polling.
*   **Risk:** Distraction from the plot.
*   **Mitigation:** "Subtle Mode" default setting (30% brightness cap).
`, 
        uploadedAt: 'Updated 2d ago', 
        relevanceScore: 95, 
        isSelected: true 
      },
      { 
        id: 'd3', 
        name: 'TECH-1249: Hue API Latency Investigation', 
        type: 'jira', 
        source: 'Jira', 
        content: `**[TECH-1249] Hue API Latency Investigation**

**Status:** IN PROGRESS
**Priority:** High
**Assignee:** Marcus Chen
**Sprint:** Core-Platform-24.12
**Reporter:** Sarah Jenkins

## Description
During initial testing of the sync feature (Build 4.2.0), we observed a latency of ~500ms between the video frame update and the light change. This exceeds our product requirement of <200ms.

## Technical Analysis
The bottleneck appears to be in the round-trip time to the Hue Cloud API. 
*   Current Path: Client -> D+ Server -> Hue Cloud -> Hue Bridge -> Bulb
*   Proposed Path: Client -> Hue Bridge (Local Network) -> Bulb

We need to investigate switching to the local Hue Bridge API V2 which supports streaming entertainment areas over DTLS.

## Acceptance Criteria
*   [ ] Benchmark Cloud API latency (Avg: 450ms)
*   [ ] Benchmark Local API latency (Target: <50ms)
*   [ ] Prototype local discovery implementation using mDNS
*   [ ] Security Review of local network access permissions (Android/iOS)

## Activity
**Marcus Chen** commented yesterday:
Local discovery is tricky because of browser mixed content security policies (HTTPS calling HTTP local IP). We might need the mobile app to act as a bridge for the TV app.

**Sarah Jenkins** commented today:
Agreed. Let's pivot to mobile-first for the controller logic. The TV app should just broadcast timecodes.
`, 
        uploadedAt: 'Created 5d ago', 
        relevanceScore: 88, 
        isSelected: true 
      },
      { id: 'd4', name: 'Guest_Research_Home_Cinema.txt', type: 'txt', source: 'Upload', content: 'Guests want immersion without distraction. 80% of surveyed users have smart lights.', uploadedAt: '2h ago', size: '14 KB', relevanceScore: 82, isSelected: true },
      { id: 'd5', name: 'DES-402: UI Mockups for Sync Settings', type: 'jira', source: 'Jira', content: `**[DES-402] UI Mockups for Sync Settings**

**Status:** DONE
**Priority:** Medium
**Assignee:** Lisa Wong
**Sprint:** Design-24.11

## Description
Need final redlines for the user settings menu where they connect their Hue Bridge.
Key states to cover:
1.  Scanning for Bridge
2.  Push button on Bridge to pair
3.  Success/Connected
4.  Error: No Bridge Found

## Deliverables
*   Figma Link: \`figma.com/file/xyz/immersive-settings\`
*   Design Tokens for "Disney Blue" vs "Hue Blue"

## Activity
**Lisa Wong** commented 1 week ago:
I've added a "Test Lights" button so users can verify the connection without starting a movie.
`, uploadedAt: 'Created 1w ago', relevanceScore: 75, isSelected: false },
    ],
    artifacts: [
      { id: 'a1', title: 'PRD: Immersive Player V1', type: ArtifactType.PRD, content: '# Product Requirements Document: Disney+ Immersive Mode\n\n## Executive Summary\nCreate a synchronized second-screen experience...', createdAt: 'Today', lastModified: 'Today' },
      { id: 'a2', title: 'Stories: Lighting Sync', type: ArtifactType.USER_STORY, content: 'As a Guest, I want my lights to dim when the movie starts...', createdAt: '2d ago', lastModified: '1d ago' }
    ]
  },
  {
    id: '2',
    name: 'MagicBand+ "Bounty Hunter" 2.0',
    description: 'Expansion of the Galaxy\'s Edge interactive game in Play Disney Parks app. Adding new Mandalorian characters and AR checkpoints.',
    status: ProjectStatus.DRAFT,
    updatedAt: '1 day ago',
    members: ['https://picsum.photos/32/32?random=4'],
    documents: [
      { 
        id: 'd1', 
        name: 'Galaxy\'s Edge Narrative Guidelines', 
        type: 'confluence', 
        source: 'Confluence', 
        content: `# Galaxy's Edge Narrative Guidelines

**Author:** Lucasfilm Story Group
**Last Updated:** Sep 12, 2024
**Confidentiality:** Internal Only

## Core Principles
1.  **In-World Only:** No "Disney" branding visible in AR or UI. Everything must look like it belongs in the Star Wars universe.
2.  **The Datapad:** The Play Disney Parks app is referred to as the "Datapad".
3.  **Aurebesh:** All text overlays in AR must be in Aurebesh (translatable on tap).

## Timeline Placement
*   **Era:** The Sequel Trilogy (Between Ep 8 and 9).
*   **Conflict:** The First Order has occupied Batuu. The Resistance has a secret base in the forest.

## Character Guidelines
*   **The Mandalorian:** Recently spotted in the Outer Rim. Can only appear near the Market.
*   **Grogu:** Must always be with Mando. No interaction directly with guests, visual only.
*   **Boba Fett:** NOT PERMITTED in this timeline (Dead/Tatooine).

## Approved Assets
*   Link to Asset Server: \`//server/starwars/assets/audio/mando_vO_01.wav\`
`, 
        uploadedAt: 'Updated 1w ago', 
        relevanceScore: 99, 
        isSelected: true 
      },
      { id: 'd2', name: 'OPS-992: Bluetooth Beacon Density Map', type: 'jira', source: 'Jira', content: `**[OPS-992] BLE Beacon Upgrade for Batuu West**

**Status:** TODO
**Priority:** Critical
**Assignee:** Facilities Ops
**Sprint:** Infra-24.10

## Description
To support the new "Bounty Hunter" quest, we need higher triangulation accuracy in the Marketplace area. Guests are reporting "Target Lost" errors when near the Droid Depot.

## Requirements
*   Install 50 new BLE beacons (Model X-200).
*   Focus density on the "Black Spire" central courtyard.
*   Calibrate signal strength to account for crowd absorption.

## Installation Schedule
*   Must be performed during 3rd Shift (02:00 - 06:00).
*   Requires cherry picker for roof access.
`, uploadedAt: 'Created 3d ago', relevanceScore: 94, isSelected: true },
    ],
    artifacts: []
  },
  {
    id: '3',
    name: 'Genie+ Yield Management AI',
    description: 'Enhancing the Lightning Lane recommendation algorithm for Epcot to better distribute crowds during Food & Wine Festival.',
    status: ProjectStatus.REVIEW,
    updatedAt: '3 days ago',
    members: ['https://picsum.photos/32/32?random=1', 'https://picsum.photos/32/32?random=5'],
    documents: [
      { id: 'd1', name: 'Epcot Crowd Flow Historical Analysis 2023', type: 'confluence', source: 'Confluence', content: '# Epcot Crowd Analysis\n\n## Findings\nWorld Showcase creates a bottleneck at 1pm.', uploadedAt: 'Updated 1w ago', relevanceScore: 96, isSelected: true },
    ],
    artifacts: []
  },
  {
    id: '4',
    name: 'ESPN+ Fantasy League Overlay',
    description: 'Real-time fantasy football stats overlay on live NFL streams.',
    status: ProjectStatus.DONE,
    updatedAt: '1 week ago',
    members: ['https://picsum.photos/32/32?random=6'],
    documents: [],
    artifacts: []
  }
];

// --- TEMPLATE DATA ---
const TEMPLATE_DATA = [
  {
    title: 'BRD (Business Requirements Document)',
    desc: 'Define the high-level business goals and scope.',
    content: `# Business Requirements Document (BRD)

## 1. Executive Summary
Briefly describe the initiative and the business problem it solves.

## 2. Business Goals & Objectives
*   **Goal 1:** [Description]
*   **Goal 2:** [Description]

## 3. Scope
### In Scope
*   Feature A
*   Feature B

### Out of Scope
*   Feature X

## 4. Key Stakeholders
*   Product:
*   Engineering:
*   Design:

## 5. Success Metrics (KPIs)
*   Metric 1:
*   Metric 2:`
  },
  {
    title: 'PRD (Product Requirements Document)',
    desc: 'Detailed functional and non-functional requirements.',
    content: `# Product Requirements Document (PRD)

## 1. Problem Statement
What specific Guest or Cast Member problem are we solving?

## 2. User Personas
*   **Persona A:** [Description]

## 3. User Stories & Requirements
| ID | Requirement | Priority |
|----|-------------|----------|
| P1 | The system shall... | High |

## 4. Functional Requirements
*   API Integration:
*   UI/UX:

## 5. Non-Functional Requirements
*   Performance:
*   Security:
*   Accessibility:

## 6. Go-to-Market Strategy`
  },
  {
    title: 'Epic',
    desc: 'High-level body of work that can be broken down into stories.',
    content: `# Epic: [Epic Name]

## Description
A high-level description of the feature set.

## Business Value
Why are we doing this?

## Child Stories
*   [Story 1]
*   [Story 2]

## Dependencies
*   [Dependency 1]`
  },
  {
    title: 'Feature Spec',
    desc: 'Specific details for a single feature implementation.',
    content: `# Feature Specification: [Feature Name]

## Overview
Detailed description of the feature functionality.

## UI/UX Design
*   Link to Figma:

## Logic & Algorithms
Describe the backend logic or algorithms required.

## Analytics Events
*   Event Name: [name], Properties: [props]`
  },
  {
    title: 'User Story (Gherkin)',
    desc: 'Agile user story format with Gherkin acceptance criteria.',
    content: `**Title:** [User Story Title]

**Narrative:**
As a **[Persona]**,
I want to **[Action]**,
So that **[Benefit]**.

**Acceptance Criteria (Gherkin):**

**Scenario 1:** [Happy Path]
*   **Given** [Precondition]
*   **And** [Another Precondition]
*   **When** [Action]
*   **Then** [Result]
*   **And** [Another Result]

**Scenario 2:** [Edge Case]
*   **Given** [Precondition]
*   **When** [Action]
*   **Then** [Result]`
  },
  {
    title: 'Acceptance Criteria',
    desc: 'Detailed conditions that a software product must satisfy.',
    content: `# Acceptance Criteria

## Feature: [Feature Name]

### Scenario: Successful Login
*   **Given** the user is on the login page
*   **When** they enter valid credentials
*   **Then** they should be redirected to the dashboard

### Scenario: Invalid Password
*   **Given** the user is on the login page
*   **When** they enter an invalid password
*   **Then** they should see an error message "Invalid credentials"`
  },
  {
    title: 'Journey Map',
    desc: 'Visual or text representation of the guest experience.',
    content: `# Guest Journey Map

## Persona: [Name]

| Stage | Actions | Thinking | Feeling | Opportunities |
|-------|---------|----------|---------|---------------|
| **Awareness** | Sees ad for MagicBand+ | "Does this work at home?" | Curious | Clarify home vs park use |
| **Consideration** | Reads reviews | "Is it worth $40?" | Hesitant | Show value add |
| **Purchase** | Buys on ShopDisney | "Hope it arrives in time." | Excited | Fast shipping |
| **Usage** | Pairs with TV | "Wow, it lights up!" | Delighted | More compatible movies |`
  }
];

// --- HELPER COMPONENTS ---

// 1. Simple Markdown Renderer
const MarkdownRenderer = ({ content }: { content: string }) => {
  if (!content) return null;
  const lines = content.split('\n');
  return (
    <div className="space-y-3 text-slate-800">
      {lines.map((line, i) => {
        // Headers
        if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-slate-900 mt-6 mb-3 pb-2 border-b border-slate-200">{line.replace('# ', '')}</h1>;
        if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-slate-800 mt-5 mb-2">{line.replace('## ', '')}</h2>;
        if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold text-slate-800 mt-4 mb-2">{line.replace('### ', '')}</h3>;
        
        // Lists
        if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
            return (
                <div key={i} className="flex items-start ml-4 mb-1">
                    <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-slate-400 rounded-full flex-shrink-0"></span>
                    <span className="text-slate-700 leading-relaxed">{parseBold(line.replace(/^[\*\-]\s/, ''))}</span>
                </div>
            );
        }

        // Checklist (Jira style)
        if (line.trim().startsWith('[ ] ')) {
             return (
                <div key={i} className="flex items-center ml-4 mb-1 gap-2">
                    <div className="w-4 h-4 border border-slate-300 rounded bg-white"></div>
                    <span className="text-slate-700">{parseBold(line.replace('[ ] ', ''))}</span>
                </div>
            );
        }
        
        // Tables (Very basic detection)
        if (line.startsWith('|')) {
           return <div key={i} className="font-mono text-xs bg-slate-50 p-2 rounded overflow-x-auto whitespace-pre border border-slate-100">{line}</div>
        }
        
        // Empty lines
        if (line.trim() === '') return <div key={i} className="h-2"></div>;
        
        // Paragraphs
        return <p key={i} className="leading-relaxed">{parseBold(line)}</p>;
      })}
    </div>
  );
};

const parseBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    // Simple code highlight
    if (part.includes('`')) {
        const codeParts = part.split(/(`.*?`)/);
        return codeParts.map((cp, j) => {
            if (cp.startsWith('`') && cp.endsWith('`')) {
                return <code key={`${i}-${j}`} className="bg-slate-100 px-1 py-0.5 rounded text-sm font-mono text-pink-600">{cp.slice(1, -1)}</code>;
            }
            return cp;
        })
    }
    return part;
  });
};

// 2. Jira Ticket Viewer
const JiraTicketView = ({ doc }: { doc: ContextDocument }) => {
  // Simple extraction logic for demo purposes
  const getField = (key: string) => {
    const line = doc.content.split('\n').find(l => l.startsWith(`**${key}:**`));
    return line ? line.split('**')[2].trim() : 'Unknown';
  };

  // Extract ID from title usually [KEY-123]
  const ticketIdMatch = doc.content.match(/\[(.*?)\]/);
  const ticketId = ticketIdMatch ? ticketIdMatch[1] : 'TICKET-001';
  const title = doc.content.split('\n')[0].replace(/\[.*?\]/, '').replace(/\*\*/g, '').trim();

  // Remove metadata lines from content body for display
  const bodyContent = doc.content.split('\n').filter(l => !l.startsWith('**') && !l.startsWith('# [')).join('\n');

  return (
    <div className="flex flex-col h-full bg-white">
        {/* Jira Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-start bg-white">
            <div className="flex items-start gap-3">
                 <div className="mt-1">
                    <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                        <CheckSquare className="w-5 h-5 text-white" />
                    </div>
                 </div>
                 <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                        <span className="font-medium hover:underline cursor-pointer">Projects</span>
                        <span>/</span>
                        <span className="font-medium hover:underline cursor-pointer">{ticketId.split('-')[0]}</span>
                        <span>/</span>
                        <span className="font-medium hover:underline cursor-pointer">{ticketId}</span>
                    </div>
                    <h1 className="text-xl font-medium text-slate-900">{title}</h1>
                 </div>
            </div>
            <div className="flex gap-2">
                <button className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium text-slate-700 transition-colors">
                    <Share className="w-4 h-4" /> Share
                </button>
            </div>
        </div>

        {/* Jira Body */}
        <div className="flex-1 overflow-hidden flex">
            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-8 pr-12">
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-slate-900 mb-2">Description</h3>
                    <div className="text-sm text-slate-800">
                        <MarkdownRenderer content={bodyContent} />
                    </div>
                </div>
            </div>

            {/* Sidebar Metadata */}
            <div className="w-80 border-l border-slate-200 p-6 bg-slate-50 overflow-y-auto">
                <div className="space-y-6">
                    <div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-2">Status</span>
                        <div className="inline-flex items-center px-3 py-1 rounded bg-blue-100 text-blue-700 text-xs font-bold uppercase">
                            {getField('Status') || 'OPEN'} <ChevronRight className="w-3 h-3 ml-1" />
                        </div>
                    </div>

                    <div className="space-y-4 border-t border-slate-200 pt-4">
                        <div className="grid grid-cols-3 gap-2 items-center">
                            <span className="text-sm text-slate-500">Assignee</span>
                            <div className="col-span-2 flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700">
                                    {getField('Assignee')?.charAt(0) || 'U'}
                                </div>
                                <span className="text-sm text-slate-700 hover:text-blue-600 cursor-pointer">{getField('Assignee')}</span>
                            </div>
                        </div>
                         <div className="grid grid-cols-3 gap-2 items-center">
                            <span className="text-sm text-slate-500">Reporter</span>
                            <div className="col-span-2 flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-700">
                                    {getField('Reporter')?.charAt(0) || 'S'}
                                </div>
                                <span className="text-sm text-slate-700 hover:text-blue-600 cursor-pointer">{getField('Reporter') || 'Sarah Jenkins'}</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 items-center">
                            <span className="text-sm text-slate-500">Priority</span>
                            <div className="col-span-2">
                                <span className="text-sm font-medium text-red-600 flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> {getField('Priority')}
                                </span>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 items-center">
                            <span className="text-sm text-slate-500">Sprint</span>
                            <div className="col-span-2">
                                <span className="text-sm text-blue-600 hover:underline cursor-pointer">{getField('Sprint')}</span>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-slate-200 pt-4">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-2">Dates</span>
                        <div className="text-xs text-slate-500 space-y-1">
                            <div className="flex justify-between"><span>Created:</span> <span>{doc.uploadedAt}</span></div>
                            <div className="flex justify-between"><span>Updated:</span> <span>Just now</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

// 3. Confluence Page Viewer
const ConfluencePageView = ({ doc }: { doc: ContextDocument }) => {
  // Remove metadata lines that look like "**Key:** Value" from the top for the main view
  const bodyContent = doc.content.split('\n').filter(l => !l.startsWith('**')).join('\n');
  const authorLine = doc.content.split('\n').find(l => l.startsWith('**Author:**'));
  const author = authorLine ? authorLine.split('**')[2].trim() : 'Unknown Author';

  return (
    <div className="flex flex-col h-full bg-white">
        {/* Confluence Header */}
        <div className="px-8 py-6 border-b border-slate-200">
             <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span className="hover:underline cursor-pointer">Product Space</span>
                <ChevronRight className="w-3 h-3" />
                <span className="hover:underline cursor-pointer">Strategy</span>
                <ChevronRight className="w-3 h-3" />
                <span>2025 Roadmap</span>
             </div>
             <h1 className="text-3xl font-bold text-slate-900 mb-4">{doc.name}</h1>
             <div className="flex items-center gap-4 text-sm">
                 <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs text-slate-600 font-bold">
                        {author.charAt(0)}
                    </div>
                    <span className="text-slate-600">Created by <span className="font-medium text-slate-900">{author}</span></span>
                 </div>
                 <span className="text-slate-400">|</span>
                 <div className="flex items-center gap-1 text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="text-xs">Last updated: {doc.uploadedAt}</span>
                 </div>
                 <span className="text-slate-400">|</span>
                 <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-0.5 rounded text-xs font-medium uppercase">
                    <CheckCircle2 className="w-3 h-3" /> Approved
                 </div>
             </div>
        </div>

        {/* Confluence Body */}
        <div className="flex-1 overflow-y-auto p-12 max-w-5xl mx-auto w-full">
            <div className="prose prose-slate max-w-none">
                <MarkdownRenderer content={bodyContent} />
            </div>
            
            {/* Mock Page Comments */}
            <div className="mt-16 pt-8 border-t border-slate-200">
                <h3 className="font-bold text-slate-700 flex items-center gap-2 mb-6">
                    <MessageSquare className="w-4 h-4" /> Comments (2)
                </h3>
                <div className="space-y-6">
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-xs">M</div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-sm text-slate-900">Mike Ross</span>
                                <span className="text-xs text-slate-500">2 days ago</span>
                            </div>
                            <p className="text-sm text-slate-700">Great alignment on the strategic pillars. Can we make sure the 'Subtle Mode' is default for accessibility?</p>
                            <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 font-medium">
                                <button className="hover:text-blue-600">Reply</button>
                                <button className="hover:text-blue-600">Like</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};


// --- COMPONENTS ---

// 1. Sidebar
const Sidebar = ({ activeView, setView }: { activeView: string, setView: (v: string) => void }) => (
  <aside className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0 z-10 hidden md:flex">
    <div className="h-16 flex items-center px-6 border-b border-slate-100 bg-[#000033]">
      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
        <Sparkles className="text-white w-5 h-5" />
      </div>
      <span className="font-bold text-xl text-white tracking-tight">Disney PM</span>
    </div>

    <nav className="flex-1 p-4 space-y-2">
      <button 
        onClick={() => setView('dashboard')}
        className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeView === 'dashboard' || activeView === 'project' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
      >
        <FolderOpen className="w-5 h-5 mr-3" />
        Projects
      </button>
      <button 
        onClick={() => setView('templates')}
        className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeView === 'templates' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
      >
        <LayoutDashboard className="w-5 h-5 mr-3" />
        Templates
      </button>
      <button 
        onClick={() => setView('settings')}
        className={`flex items-center w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeView === 'settings' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
      >
        <Settings className="w-5 h-5 mr-3" />
        Settings
      </button>

      <div className="pt-6 mt-6 border-t border-slate-100">
        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Segments</p>
        <div className="flex items-center px-4 py-2 text-sm text-slate-600">
          <div className="w-2 h-2 rounded-full bg-indigo-500 mr-3"></div>
          Disney Streaming
        </div>
        <div className="flex items-center px-4 py-2 text-sm text-slate-600">
          <div className="w-2 h-2 rounded-full bg-emerald-500 mr-3"></div>
          Parks & Experiences
        </div>
        <div className="flex items-center px-4 py-2 text-sm text-slate-600">
          <div className="w-2 h-2 rounded-full bg-red-500 mr-3"></div>
          ESPN & Sports
        </div>
      </div>
    </nav>

    <div className="p-4 border-t border-slate-100">
      <div className="flex items-center">
        <img src="https://picsum.photos/40/40" alt="Profile" className="w-9 h-9 rounded-full border border-slate-200" />
        <div className="ml-3">
          <p className="text-sm font-medium text-slate-700">Alex Morgan</p>
          <p className="text-xs text-slate-500">Principal Product Lead</p>
        </div>
      </div>
    </div>
  </aside>
);

// 2. Dashboard View
const Dashboard = ({ 
  projects, 
  onProjectClick,
  onNewProject
}: { 
  projects: Project[], 
  onProjectClick: (id: string) => void,
  onNewProject: () => void
}) => {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Active Initiatives</h1>
          <p className="text-slate-500 mt-1">Manage product innovations across the Disney ecosystem.</p>
        </div>
        <button 
          onClick={onNewProject}
          className="bg-[#0033cc] hover:bg-[#002299] text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center shadow-sm transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Initiative
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div 
            key={project.id} 
            onClick={() => onProjectClick(project.id)}
            className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                project.status === ProjectStatus.IN_PROGRESS ? 'bg-blue-50 text-blue-700' :
                project.status === ProjectStatus.DONE ? 'bg-emerald-50 text-emerald-700' :
                project.status === ProjectStatus.REVIEW ? 'bg-amber-50 text-amber-700' :
                'bg-slate-100 text-slate-600'
              }`}>
                {project.status}
              </span>
              <MoreVertical className="w-5 h-5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
              {project.name}
            </h3>
            <p className="text-sm text-slate-500 mb-6 line-clamp-2 leading-relaxed">
              {project.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex -space-x-2">
                {project.members.map((m, i) => (
                  <img key={i} src={m} className="w-7 h-7 rounded-full border-2 border-white" alt="Member" />
                ))}
              </div>
              <div className="flex items-center text-xs text-slate-500">
                 <Bot className="w-3 h-3 mr-1 text-purple-500" />
                 <span className="font-medium text-purple-600">{project.documents.filter(d => d.relevanceScore > 80).length} High Relevance Files</span>
              </div>
            </div>
          </div>
        ))}
        
        {/* Empty State / Add New Card */}
        <button 
          onClick={onNewProject}
          className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 transition-all min-h-[200px] group"
        >
          <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-3 group-hover:bg-white group-hover:shadow-sm">
            <Plus className="w-6 h-6" />
          </div>
          <span className="font-bold text-sm">Create New Initiative</span>
        </button>
      </div>
    </div>
  );
};

// 3. Project Detail View
const ProjectDetail = ({ 
  project, 
  onBack, 
  onGenerate,
  onToggleDocument,
  onAddContext,
  onAddMember,
  onPreviewDocument
}: { 
  project: Project, 
  onBack: () => void, 
  onGenerate: () => void,
  onToggleDocument: (docId: string) => void,
  onAddContext: () => void,
  onAddMember: () => void,
  onPreviewDocument: (doc: ContextDocument) => void
}) => {
  
  const getRelevanceColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    if (score >= 70) return 'text-blue-600 bg-blue-50 border-blue-100';
    if (score >= 50) return 'text-amber-600 bg-amber-50 border-amber-100';
    return 'text-slate-500 bg-slate-100 border-slate-200';
  };

  const sortedDocuments = [...project.documents].sort((a, b) => b.relevanceScore - a.relevanceScore);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center">
          <button onClick={onBack} className="mr-4 text-slate-400 hover:text-slate-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <nav className="flex items-center text-sm font-medium text-slate-500">
            <span>Initiatives</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-slate-900 bg-slate-100 px-2 py-1 rounded-md">{project.name}</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-slate-500 hover:text-blue-600 p-2 rounded-full hover:bg-blue-50 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="h-8 w-px bg-slate-200"></div>
           <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            Share with Imagineers
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          {/* Project Header */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm mb-8">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-slate-900">{project.name}</h1>
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                    {project.status}
                  </span>
                </div>
                <p className="text-slate-600 max-w-2xl">{project.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {project.members.map((m, i) => (
                    <img key={i} src={m} className="w-10 h-10 rounded-full border-2 border-white ring-1 ring-slate-100" alt="Member" />
                  ))}
                </div>
                <button 
                  onClick={onAddMember}
                  className="w-10 h-10 rounded-full bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-colors"
                  title="Add Colleague"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Context Files Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-900 flex items-center">
                  <Bot className="w-5 h-5 text-purple-600 mr-2" />
                  AI Suggested Context
                </h2>
                <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-md border border-purple-200">
                  {project.documents.filter(d => d.isSelected).length} selected
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                Our AI has analyzed Confluence & Jira to find documents relevant to this initiative. Select the ones you want to use for generation.
              </p>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {sortedDocuments.map(doc => (
                    <div 
                      key={doc.id} 
                      className={`p-4 transition-all flex items-start gap-3 group hover:bg-slate-50 ${doc.isSelected ? 'bg-blue-50/30' : ''}`}
                    >
                      <div className="pt-1">
                        <input 
                          type="checkbox" 
                          checked={doc.isSelected}
                          onChange={() => onToggleDocument(doc.id)}
                          className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                      </div>
                      
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide border ${
                            doc.source === 'Jira' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                            doc.source === 'Confluence' ? 'bg-cyan-100 text-cyan-700 border-cyan-200' :
                            doc.source === 'Slack' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                            doc.source === 'SharePoint' ? 'bg-teal-100 text-teal-700 border-teal-200' :
                            'bg-slate-100 text-slate-700 border-slate-200'
                          }`}>
                            {doc.source}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${getRelevanceColor(doc.relevanceScore)}`}>
                             <Sparkles className="w-3 h-3" />
                             {doc.relevanceScore}% Match
                          </span>
                        </div>
                        
                        <div 
                          className="cursor-pointer group-hover:text-blue-700" 
                          onClick={() => onPreviewDocument(doc)}
                        >
                          <p className={`text-sm font-semibold truncate ${doc.isSelected ? 'text-blue-900' : 'text-slate-700'}`}>
                            {doc.name}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2 mt-1">
                          {doc.source === 'Jira' && <Trello className="w-3 h-3 text-slate-400" />}
                          {doc.source === 'Confluence' && <BookOpen className="w-3 h-3 text-slate-400" />}
                          {doc.source === 'Slack' && <MessageSquare className="w-3 h-3 text-slate-400" />}
                          {doc.source === 'SharePoint' && <Share className="w-3 h-3 text-slate-400" />}
                          {doc.source === 'Upload' && <FileText className="w-3 h-3 text-slate-400" />}
                          
                          <span className="text-xs text-slate-500">{doc.uploadedAt}</span>
                          {doc.size && <span className="text-xs text-slate-400">• {doc.size}</span>}
                          
                          <button onClick={() => onPreviewDocument(doc)} className="ml-auto text-xs text-blue-600 hover:text-blue-800 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                               <Eye className="w-3 h-3 mr-1" /> Preview
                           </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-slate-50 border-t border-slate-200">
                  <button 
                    onClick={onAddContext}
                    className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 text-sm font-medium hover:bg-white hover:border-blue-400 hover:text-blue-600 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Context Source
                  </button>
                </div>
              </div>
            </div>

            {/* Artifacts Column */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-900 flex items-center">
                  <Sparkles className="w-5 h-5 text-purple-600 mr-2" />
                  Generated Artifacts
                </h2>
                <button 
                  onClick={onGenerate}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-bold shadow-md shadow-blue-200 flex items-center transition-all"
                >
                  <Plus className="w-4 h-4 mr-1.5" />
                  New Artifact
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {project.artifacts.map(artifact => (
                  <div key={artifact.id} className="bg-white p-5 rounded-xl border border-slate-200 hover:shadow-md hover:border-blue-300 transition-all group flex flex-col h-full cursor-pointer">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        artifact.type === ArtifactType.PRD ? 'bg-purple-50 text-purple-700 border-purple-100' :
                        artifact.type === ArtifactType.EPIC ? 'bg-orange-50 text-orange-700 border-orange-100' :
                        'bg-emerald-50 text-emerald-700 border-emerald-100'
                      } border`}>
                        {artifact.type}
                      </span>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="p-1 hover:bg-slate-100 rounded"><Download className="w-4 h-4 text-slate-400" /></button>
                      </div>
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg mb-2">{artifact.title}</h3>
                    <p className="text-sm text-slate-500 line-clamp-3 mb-4 flex-1">
                      {artifact.content.substring(0, 150)}...
                    </p>
                    <div className="pt-3 border-t border-slate-100 flex items-center text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      Created {artifact.createdAt}
                    </div>
                  </div>
                ))}

                <button 
                  onClick={onGenerate}
                  className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600 transition-all min-h-[200px]"
                >
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-3 shadow-sm">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-sm">Generate Magic</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Generate Artifact View (Wizard)
const CreateArtifact = ({ 
  project, 
  onCancel, 
  onSuccess 
}: { 
  project: Project, 
  onCancel: () => void, 
  onSuccess: (artifact: Artifact) => void 
}) => {
  const [step, setStep] = useState(1);
  const [type, setType] = useState<ArtifactType | null>(null);
  const [notes, setNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const selectedDocs = project.documents.filter(d => d.isSelected);

  const handleGenerate = async () => {
    if (!type) return;
    setIsGenerating(true);
    
    // Using only selected documents for context
    const contextContent = selectedDocs.map(d => d.content);
    
    try {
      const generatedContent = await generateArtifact(type, notes, contextContent);
      
      const newArtifact: Artifact = {
        id: Math.random().toString(36).substr(2, 9),
        title: `${type}: ${notes.substring(0, 20)}...`,
        type: type,
        content: generatedContent,
        createdAt: 'Just now',
        lastModified: 'Just now'
      };

      onSuccess(newArtifact);

    } catch (error) {
      alert("Failed to generate. Please check your API Key in the code.");
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Create New Artifact</h2>
            <p className="text-slate-500 text-sm mt-1">Our Disney Magic AI will guide you through the process.</p>
          </div>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
            <span className="sr-only">Close</span>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {isGenerating ? (
           <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
             <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-6"></div>
             <h3 className="text-xl font-bold text-slate-900 mb-2">Generating Magic...</h3>
             <p className="text-slate-500 max-w-md">Consulting the digital archives and structuring your document for the Imagineers. This takes just a moment.</p>
           </div>
        ) : (
          <div className="p-8 overflow-y-auto">
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm mr-3">1</span>
                  Select Artifact Type
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.values(ArtifactType).map((t) => (
                    <button 
                      key={t}
                      onClick={() => setType(t)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        type === t 
                        ? 'border-blue-600 bg-blue-50 text-blue-700' 
                        : 'border-slate-100 hover:border-blue-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <span className="font-bold block mb-1">{t}</span>
                      <span className="text-xs opacity-70">Generate a structured {t.toLowerCase()}.</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                 <h3 className="text-lg font-bold text-slate-800 flex items-center">
                  <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm mr-3">2</span>
                  Provide Input
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Core Idea & Notes</label>
                    <textarea 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full h-40 p-4 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none text-slate-800 placeholder:text-slate-400 resize-none transition-all"
                      placeholder="Describe the magical experience, guest needs, or operational requirements..."
                    />
                    <div className="flex justify-between mt-2 text-xs text-slate-400">
                      <span className="italic">The more detail, the better the magic.</span>
                      <span>{notes.length}/2000</span>
                    </div>
                  </div>

                  <div>
                     <label className="block text-sm font-bold text-slate-700 mb-2">Selected Context</label>
                     <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                           <Bot className="w-4 h-4 text-purple-600" />
                           <span className="text-sm font-semibold text-slate-700">{selectedDocs.length} Documents Selected</span>
                        </div>
                        {selectedDocs.length > 0 ? (
                           <ul className="space-y-1">
                              {selectedDocs.map(d => (
                                 <li key={d.id} className="text-xs text-slate-500 flex items-center truncate">
                                    <CheckCircle2 className="w-3 h-3 text-emerald-500 mr-2 flex-shrink-0" />
                                    {d.name}
                                 </li>
                              ))}
                           </ul>
                        ) : (
                           <p className="text-xs text-slate-400 italic">No context files selected. Go back to project details to select files.</p>
                        )}
                     </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        {!isGenerating && (
          <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
             <button 
                onClick={step === 1 ? onCancel : () => setStep(1)}
                className="px-6 py-3 rounded-full font-bold text-slate-500 hover:bg-slate-200 transition-colors"
              >
                {step === 1 ? 'Cancel' : 'Back'}
              </button>
              
              <button 
                disabled={step === 1 ? !type : !notes}
                onClick={step === 1 ? () => setStep(2) : handleGenerate}
                className={`px-8 py-3 rounded-full font-bold text-white shadow-lg flex items-center gap-2 transition-all ${
                  (step === 1 ? !type : !notes) 
                  ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                  : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-300 hover:-translate-y-0.5'
                }`}
              >
                {step === 1 ? 'Next' : 'Generate Artifact'}
                {step === 1 ? <ChevronRight className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 5. Artifact Editor View
const ArtifactEditor = ({ artifact, onBack }: { artifact: Artifact, onBack: () => void }) => {
  const [content, setContent] = useState(artifact.content);

  return (
    <div className="h-screen flex flex-col bg-white">
      <header className="border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 bg-white z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-slate-900">{artifact.title}</h1>
             <div className="flex items-center gap-2 text-xs text-slate-500">
               <span className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-medium">{artifact.type}</span>
               <span>•</span>
               <span>Generated just now</span>
             </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center px-4 py-2 rounded-lg bg-slate-50 text-slate-700 text-sm font-bold border border-slate-200 hover:bg-slate-100">
             <Download className="w-4 h-4 mr-2" /> Export
          </button>
          <button className="flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-sm">
             <Save className="w-4 h-4 mr-2" /> Save
          </button>
          <img src="https://picsum.photos/32/32" className="w-8 h-8 rounded-full ml-2 border border-slate-200" alt="User" />
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-slate-50 p-8 flex justify-center">
          <div className="w-full max-w-4xl bg-white min-h-[800px] shadow-sm border border-slate-200 rounded-xl p-12">
             <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full h-full min-h-[700px] resize-none outline-none text-slate-800 leading-relaxed font-mono text-sm"
                spellCheck="false"
             />
          </div>
        </main>
      </div>
    </div>
  );
};

// 6. Templates View
const TemplatesView = ({ onViewTemplate }: { onViewTemplate: (t: any) => void }) => (
  <div className="p-8 max-w-7xl mx-auto">
    <div className="mb-8">
      <h1 className="text-2xl font-bold text-slate-900">Templates</h1>
      <p className="text-slate-500 mt-1">Jumpstart your documentation with standard structures.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       {TEMPLATE_DATA.map((t, i) => (
         <div 
            key={i} 
            onClick={() => onViewTemplate(t)}
            className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-md transition-all cursor-pointer group flex flex-col"
         >
            <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">{t.title}</h3>
            <p className="text-sm text-slate-500 mb-4 flex-1">{t.desc}</p>
            <button className="text-sm font-bold text-blue-600 flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
              View Template <ChevronRight className="w-4 h-4 ml-1" />
            </button>
         </div>
       ))}
    </div>
  </div>
);

// 7. Settings View
const SettingsView = () => (
   <div className="p-8 max-w-4xl mx-auto">
    <div className="mb-8">
      <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
      <p className="text-slate-500 mt-1">Manage your Cast Member profile and preferences.</p>
    </div>

    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center">
          <img src="https://picsum.photos/64/64" className="w-16 h-16 rounded-full border border-slate-200 mr-4" alt="Profile" />
          <div>
            <h3 className="text-lg font-bold text-slate-900">Alex Morgan</h3>
            <p className="text-sm text-slate-500">alex.morgan@disney.com</p>
          </div>
        </div>
        <button className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50">Edit Profile</button>
      </div>
      
      <div className="p-6">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">Preferences</h3>
        <div className="space-y-4">
           <div className="flex items-center justify-between">
             <div className="flex items-center">
               <Bell className="w-5 h-5 text-slate-400 mr-3" />
               <span className="text-slate-700">Email Notifications</span>
             </div>
             <div className="w-10 h-6 bg-blue-600 rounded-full relative cursor-pointer"><div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div></div>
           </div>
           <div className="flex items-center justify-between">
             <div className="flex items-center">
               <Bot className="w-5 h-5 text-slate-400 mr-3" />
               <span className="text-slate-700">AI Model Version</span>
             </div>
             <select className="border-slate-300 border rounded-lg text-sm p-1.5 bg-slate-50">
               <option>Gemini 2.5 Flash</option>
               <option>Gemini 3.0 Pro</option>
             </select>
           </div>
        </div>
      </div>

       <div className="p-6 bg-slate-50">
         <button className="text-red-600 font-medium text-sm flex items-center hover:text-red-700">
           <LogOut className="w-4 h-4 mr-2" /> Sign Out
         </button>
       </div>
    </div>
  </div>
);

// 8. Create Project Modal
const CreateProjectModal = ({ isOpen, onClose, onCreate }: { isOpen: boolean, onClose: () => void, onCreate: (name: string, desc: string, member: string) => void }) => {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [member, setMember] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) {
      onCreate(name, desc, member);
      setName('');
      setDesc('');
      setMember('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">Create New Initiative</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Initiative Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900"
              placeholder="e.g. MagicBand+ 3.0"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Description</label>
            <textarea 
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900 h-24 resize-none"
              placeholder="Briefly describe the goals of this initiative..."
            />
          </div>
           <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Add Colleague (Optional)</label>
            <div className="flex gap-2">
                <input 
                  type="text" 
                  value={member}
                  onChange={(e) => setMember(e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900"
                  placeholder="e.g. jane.doe@disney.com"
                />
                <div className="w-10 h-10 flex items-center justify-center bg-slate-100 rounded-lg text-slate-400">
                    <UserPlus className="w-5 h-5" />
                </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={!name}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Initiative
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


// 9. Add Context Modal
const AddContextModal = ({ 
  isOpen, 
  onClose, 
  onAddFile, 
  onAddUrl 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  onAddFile: (file: File) => void,
  onAddUrl: (url: string) => void
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [url, setUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      onAddUrl(url);
      setUrl('');
      onClose();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onAddFile(e.target.files[0]);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">Add Context Source</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex border-b border-slate-100">
          <button 
            className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'upload' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('upload')}
          >
            Upload File
          </button>
          <button 
            className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'url' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setActiveTab('url')}
          >
            Link URL
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'upload' ? (
            <div className="space-y-4">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileChange}
              />
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-3 text-blue-500">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium text-slate-700">Click to upload documents</p>
                <p className="text-xs text-slate-400 mt-1">PDF, DOCX, TXT supported</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUrlSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Source URL</label>
                <div className="relative">
                  <Globe className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" />
                  <input 
                    type="url" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-slate-900"
                    placeholder="https://jira.disney.com/browse/..."
                    autoFocus
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Supports Jira, Confluence, SharePoint, and Slack links.
                </p>
              </div>
              <button 
                type="submit" 
                disabled={!url}
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium disabled:opacity-50"
              >
                Import Context
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'project' | 'create' | 'editor' | 'templates' | 'settings'>('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isAddContextModalOpen, setIsAddContextModalOpen] = useState(false);
  
  // States for Modals
  const [viewingTemplate, setViewingTemplate] = useState<any>(null);
  const [previewDoc, setPreviewDoc] = useState<ContextDocument | null>(null);

  const activeProject = projects.find(p => p.id === selectedProjectId);

  const handleProjectClick = (id: string) => {
    setSelectedProjectId(id);
    setActiveView('project');
  };

  const handleCreateProject = (name: string, desc: string, member: string) => {
    const newMembers = ['https://picsum.photos/32/32?random=9'];
    if(member) newMembers.push(`https://ui-avatars.com/api/?name=${encodeURIComponent(member)}&background=random`);

    const newProject: Project = {
      id: Math.random().toString(36).substr(2, 9),
      name: name,
      description: desc,
      status: ProjectStatus.DRAFT,
      updatedAt: 'Just now',
      members: newMembers,
      documents: [],
      artifacts: []
    };
    setProjects([newProject, ...projects]);
  };

  const handleArtifactCreated = (newArtifact: Artifact) => {
    if (selectedProjectId) {
      const updatedProjects = projects.map(p => {
        if (p.id === selectedProjectId) {
          return { ...p, artifacts: [newArtifact, ...p.artifacts] };
        }
        return p;
      });
      setProjects(updatedProjects);
      setSelectedArtifact(newArtifact);
      setActiveView('editor');
    }
  };

  const handleToggleDocument = (docId: string) => {
    if (selectedProjectId) {
       const updatedProjects = projects.map(p => {
          if (p.id === selectedProjectId) {
             const updatedDocs = p.documents.map(d => {
                if (d.id === docId) {
                   return { ...d, isSelected: !d.isSelected };
                }
                return d;
             });
             return { ...p, documents: updatedDocs };
          }
          return p;
       });
       setProjects(updatedProjects);
    }
  };

  const handleAddFile = (file: File) => {
     if (selectedProjectId) {
       const newDoc: ContextDocument = {
         id: Math.random().toString(36).substr(2, 9),
         name: file.name,
         type: file.name.endsWith('.pdf') ? 'pdf' : 'txt',
         source: 'Upload',
         content: `Content of ${file.name}... (Simulated)`, // In a real app we would read the file
         uploadedAt: 'Just now',
         size: `${(file.size / 1024).toFixed(1)} KB`,
         relevanceScore: 100, // Manually uploaded files are usually relevant
         isSelected: true
       };

       const updatedProjects = projects.map(p => {
        if (p.id === selectedProjectId) {
          return { ...p, documents: [newDoc, ...p.documents] };
        }
        return p;
      });
      setProjects(updatedProjects);
     }
  };

  const handleAddUrl = (url: string) => {
    if (selectedProjectId) {
      let type: ContextDocument['type'] = 'txt';
      let source: ContextDocument['source'] = 'Upload'; // Default
      let name = 'Imported Link';
      let content = 'Simulated content fetched from URL...';

      if (url.includes('jira')) {
        type = 'jira';
        source = 'Jira';
        name = `JIRA-${Math.floor(Math.random() * 1000)}: Simulated Ticket`;
        content = `**[${name}] Feature Request**\n\n**Status:** OPEN\n**Priority:** High\n\n**Description:**\nContent fetched from ${url}.\n\nThis is a simulated Jira ticket body.`;
      } else if (url.includes('confluence') || url.includes('wiki')) {
        type = 'confluence';
        source = 'Confluence';
        name = 'Simulated Confluence Page';
        content = `# Product Spec (Draft)\n\n**Author:** Imported User\n**Last Updated:** Today\n**Status:** Draft\n\n**Source:** ${url}\n\n## Overview\nThis page contains requirements imported from Confluence.`;
      } else if (url.includes('slack')) {
        type = 'slack';
        source = 'Slack';
        name = 'Slack Thread';
        content = `**Channel:** #general\n**Thread:** ${url}\n\n*User A:* Has anyone seen the new specs?\n*User B:* Yes, they are in the drive.`;
      } else if (url.includes('sharepoint')) {
        type = 'sharepoint';
        source = 'SharePoint';
        name = 'SharePoint Document';
        content = `**Document:** Strategy.docx\n**Location:** ${url}\n\n[Simulated content of the word doc]`;
      }

      const newDoc: ContextDocument = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        type,
        source,
        content,
        uploadedAt: 'Just now',
        relevanceScore: 90,
        isSelected: true
      };

      const updatedProjects = projects.map(p => {
        if (p.id === selectedProjectId) {
          return { ...p, documents: [newDoc, ...p.documents] };
        }
        return p;
      });
      setProjects(updatedProjects);
    }
  };

  const handleAddMember = () => {
    if (selectedProjectId) {
      const name = window.prompt("Enter colleague's name:");
      if (name) {
         const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
         const updatedProjects = projects.map(p => {
            if (p.id === selectedProjectId) {
              return { ...p, members: [...p.members, avatar] };
            }
            return p;
          });
          setProjects(updatedProjects);
      }
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar is always visible except in full-screen editor or wizard for clean focus */}
      {activeView !== 'create' && activeView !== 'editor' && (
        <Sidebar activeView={activeView === 'project' ? 'dashboard' : activeView} setView={(v) => setActiveView(v as any)} />
      )}

      {/* Main Content Area */}
      <main className={`flex-1 overflow-hidden transition-all ${activeView !== 'create' && activeView !== 'editor' ? 'md:ml-64' : ''}`}>
        
        {activeView === 'dashboard' && (
          <Dashboard 
            projects={projects} 
            onProjectClick={handleProjectClick} 
            onNewProject={() => setIsProjectModalOpen(true)}
          />
        )}

        {activeView === 'templates' && <TemplatesView onViewTemplate={setViewingTemplate} />}
        {activeView === 'settings' && <SettingsView />}

        {activeView === 'project' && activeProject && (
          <ProjectDetail 
            project={activeProject} 
            onBack={() => setActiveView('dashboard')}
            onGenerate={() => setActiveView('create')}
            onToggleDocument={handleToggleDocument}
            onAddContext={() => setIsAddContextModalOpen(true)}
            onAddMember={handleAddMember}
            onPreviewDocument={setPreviewDoc}
          />
        )}

        {activeView === 'create' && activeProject && (
          <CreateArtifact 
            project={activeProject}
            onCancel={() => setActiveView('project')}
            onSuccess={handleArtifactCreated}
          />
        )}

        {activeView === 'editor' && selectedArtifact && (
          <ArtifactEditor 
            artifact={selectedArtifact}
            onBack={() => setActiveView('project')}
          />
        )}

      </main>

      <CreateProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)} 
        onCreate={handleCreateProject}
      />

      <AddContextModal 
        isOpen={isAddContextModalOpen}
        onClose={() => setIsAddContextModalOpen(false)}
        onAddFile={handleAddFile}
        onAddUrl={handleAddUrl}
      />

      {/* Template View Modal */}
      {viewingTemplate && (
         <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl h-[80vh] overflow-hidden flex flex-col">
               <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0">
                  <h2 className="text-xl font-bold text-slate-900">{viewingTemplate.title}</h2>
                  <button onClick={() => setViewingTemplate(null)} className="text-slate-400 hover:text-slate-600">
                     <X className="w-6 h-6" />
                  </button>
               </div>
               <div className="flex-1 overflow-auto p-8 bg-slate-50">
                  <pre className="font-mono text-sm whitespace-pre-wrap text-slate-700">{viewingTemplate.content}</pre>
               </div>
            </div>
         </div>
      )}

      {/* Document Preview Modal */}
      {previewDoc && (
         <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-6xl h-[90vh] overflow-hidden flex flex-col">
               <div className="flex justify-end p-2 absolute top-4 right-4 z-10">
                   <button onClick={() => setPreviewDoc(null)} className="text-slate-400 hover:text-slate-600 bg-white rounded-full p-1 shadow-sm border border-slate-200">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               {/* Render specific view based on source */}
               {previewDoc.source === 'Jira' ? (
                  <JiraTicketView doc={previewDoc} />
               ) : previewDoc.source === 'Confluence' ? (
                  <ConfluencePageView doc={previewDoc} />
               ) : (
                   <div className="flex flex-col h-full bg-white">
                        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                                    <FileText className="w-5 h-5 text-slate-600" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900 truncate max-w-md">{previewDoc.name}</h2>
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <span>{previewDoc.source}</span>
                                        <span>•</span>
                                        <span>{previewDoc.uploadedAt}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 overflow-auto bg-slate-50 p-8 flex justify-center">
                            <div className="bg-white shadow-sm border border-slate-200 w-full max-w-4xl min-h-full p-12">
                                <MarkdownRenderer content={previewDoc.content} />
                            </div>
                        </div>
                   </div>
               )}
            </div>
         </div>
      )}

    </div>
  );
}

export default App;
