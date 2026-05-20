import React, { useState } from 'react';
import {
  Database, Users, Key, UsersRound, GitBranch,
  Mail, Link, Send, UserPlus, FolderTree, Braces,
  Info, Type, Hash, List, AlignLeft
} from 'lucide-react';

// --- Theme Components ---

const DotPattern = () => (
  <div className="fixed inset-0 z-[-1] h-full w-full bg-[#131010] pointer-events-none">
    <div className="absolute h-full w-full bg-[radial-gradient(#B7B1B1_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
  </div>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm text-[10px] font-mono font-medium border text-[#B7B1B1] bg-[#131010] border-[#B7B1B1]/40 select-none">
    {children}
  </span>
);

// --- Syntax Highlighted JSON Viewer ---

const JsonViewer = ({ data }) => {
  const highlight = (jsonStr) => {
    return jsonStr
      .replace(/"(.*?)":/g, '<span class="text-[#F2EDED]">"$1"</span>:') // Keys
      .replace(/: "(.*?)"/g, ': <span class="text-emerald-400">"$1"</span>') // Strings
      .replace(/: ([0-9]+)/g, ': <span class="text-amber-400">$1</span>') // Numbers
      .replace(/: (true|false)/g, ': <span class="text-amber-400">$1</span>'); // Booleans
  };

  return (
    <div className="bg-[#0a0808] border border-[#B7B1B1]/20 rounded-sm p-4 overflow-x-auto h-full">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#B7B1B1]/10 text-xs font-mono text-[#B7B1B1]">
        <Braces className="w-3.5 h-3.5" /> EXAMPLE PAYLOAD
      </div>
      <pre
        className="text-[11px] font-mono text-[#B7B1B1] leading-relaxed"
        dangerouslySetInnerHTML={{ __html: highlight(JSON.stringify(data, null, 2)) }}
      />
    </div>
  );
};

// --- SVG Database Diagram Component (ER Style) ---

const DatabaseDiagram = () => {
  const tables = [
    {
      id: 'users',
      title: 'users',
      path: '/users/{uid}',
      color: '#f59e0b',
      x: 30, y: 160,
      fields: [
        { name: '{uid}', type: 'PK', isKey: true },
        { name: 'apiKey', type: 'FK', isKey: true }
      ]
    },
    {
      id: 'slugs',
      title: 'newsletterPublicSlugs',
      path: '/newsletterPublicSlugs/{slug}',
      color: '#3b82f6',
      x: 30, y: 520,
      fields: [
        { name: '{slug}', type: 'PK', isKey: true },
        { name: 'apiKey', type: 'FK', isKey: true },
        { name: 'newsletterId', type: 'FK', isKey: true }
      ]
    },
    {
      id: 'accounts',
      title: 'accounts',
      path: '/{apiKey}',
      color: '#10b981',
      x: 340, y: 260,
      fields: [
        { name: '{apiKey}', type: 'PK', isKey: true },
        { name: 'createdAt', type: 'date', isKey: false },
        { name: 'credit', type: 'number', isKey: false },
        { name: 'owner', type: 'string', isKey: false },
        { name: 'email', type: 'string', isKey: false },
        { name: 'photoURL', type: 'string', isKey: false },
        { name: 'uid', type: 'string', isKey: false },
        { name: 'emails[]', type: 'array', isKey: false }
      ]
    },
    {
      id: 'analytics',
      title: 'analytics',
      path: '/analytics/{eventId}',
      color: '#8b5cf6',
      x: 650, y: 30,
      fields: [
        { name: '{eventId}', type: 'PK', isKey: true },
        { name: 'registeredAt', type: 'date', isKey: false },
        { name: 'role', type: 'string', isKey: false },
        { name: 'uid', type: 'string', isKey: false }
      ]
    },
    {
      id: 'audiences',
      title: 'audiences',
      path: '/audiences/{apiKey}/{groupId}',
      color: '#8b5cf6',
      x: 650, y: 200,
      fields: [
        { name: '{groupId}', type: 'PK', isKey: true },
        { name: 'name', type: 'string', isKey: false },
        { name: 'icon', type: 'string', isKey: false },
        { name: 'iconType', type: 'string', isKey: false },
        { name: 'createdAt', type: 'date', isKey: false },
        { name: 'contacts[]', type: 'array', isKey: false }
      ]
    },
    {
      id: 'workflows',
      title: 'workflows',
      path: '/workflows/{apiKey}/{workflowId}',
      color: '#8b5cf6',
      x: 650, y: 410,
      fields: [
        { name: '{workflowId}', type: 'PK', isKey: true },
        { name: 'name', type: 'string', isKey: false },
        { name: 'description', type: 'string', isKey: false },
        { name: 'createdAt', type: 'date', isKey: false },
        { name: 'updatedAt', type: 'date', isKey: false },
        { name: 'nodes[]', type: 'array', isKey: false },
        { name: 'edges[]', type: 'array', isKey: false }
      ]
    },
    {
      id: 'newsletters',
      title: 'newsletters',
      path: '/newsletters/{apiKey}/{newsletterId}',
      color: '#8b5cf6',
      x: 650, y: 650,
      fields: [
        { name: '{newsletterId}', type: 'PK', isKey: true },
        { name: 'title', type: 'string', isKey: false },
        { name: 'slug', type: 'string', isKey: false },
        { name: 'accentColor', type: 'string', isKey: false },
        { name: 'heroImage', type: 'string', isKey: false },
        { name: 'tagline', type: 'string', isKey: false },
        { name: 'subscriberCount', type: 'number', isKey: false },
        { name: 'sendCount', type: 'number', isKey: false },
        { name: 'createdAt', type: 'date', isKey: false },
        { name: 'lastSentAt', type: 'date', isKey: false }
      ]
    },
    {
      id: 'subscribers',
      title: 'newsletterSubscribers',
      path: '/.../{newsletterId}/{subscriberId}',
      color: '#ec4899',
      x: 960, y: 540,
      fields: [
        { name: '{subscriberId}', type: 'PK', isKey: true },
        { name: 'email', type: 'string', isKey: false },
        { name: 'name', type: 'string', isKey: false },
        { name: 'source', type: 'string', isKey: false },
        { name: 'subscribedAt', type: 'date', isKey: false },
        { name: 'unsubscribeToken', type: 'string', isKey: false }
      ]
    },
    {
      id: 'sends',
      title: 'newsletterSends',
      path: '/.../{newsletterId}/{sendId}',
      color: '#ec4899',
      x: 960, y: 750,
      fields: [
        { name: '{sendId}', type: 'PK', isKey: true },
        { name: 'subject', type: 'string', isKey: false },
        { name: 'sentAt', type: 'date', isKey: false },
        { name: 'sentCount', type: 'number', isKey: false }
      ]
    }
  ];

  // Helper to get exact y-coordinate of a specific field in a table for routing arrows
  const getFieldY = (tableId, fieldIndex) => {
    const table = tables.find(t => t.id === tableId);
    return table.y + 45 + (fieldIndex * 22) + 11;
  };

  const edges = [
    { from: 'users', fromField: 1, to: 'accounts', toField: 0, color: '#10b981' },
    { from: 'slugs', fromField: 1, to: 'accounts', toField: 0, color: '#10b981' },
    { from: 'slugs', fromField: 2, to: 'newsletters', toField: 0, color: '#8b5cf6', dashed: true },
    { from: 'accounts', fromField: 0, to: 'analytics', toField: 0, color: '#8b5cf6' },
    { from: 'accounts', fromField: 0, to: 'audiences', toField: 0, color: '#8b5cf6' },
    { from: 'accounts', fromField: 0, to: 'workflows', toField: 0, color: '#8b5cf6' },
    { from: 'accounts', fromField: 0, to: 'newsletters', toField: 0, color: '#8b5cf6' },
    { from: 'newsletters', fromField: 0, to: 'subscribers', toField: 0, color: '#ec4899' },
    { from: 'newsletters', fromField: 0, to: 'sends', toField: 0, color: '#ec4899' }
  ];

  const TABLE_WIDTH = 250;

  return (
    <div className="w-full overflow-x-auto bg-[#0a0808] border border-[#B7B1B1]/20 rounded-sm mb-16 p-6 shadow-inner custom-scrollbar">
      <div className="min-w-[1250px]">
        <svg viewBox="0 0 1250 960" className="w-full h-auto">
          <defs>
            <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000" floodOpacity="0.5" />
            </filter>
          </defs>

          <style>
            {`
              @keyframes flow { to { stroke-dashoffset: -20; } }
              .animated-edge { animation: flow 1s linear infinite; }
              .table-group { transition: all 0.3s ease; }
              .table-group:hover rect.table-bg { stroke: #B7B1B1; stroke-width: 1.5px; }
            `}
          </style>

          {/* Grouping Box for API Key Scoped Data */}
          <rect x="310" y="15" width="910" height="930" rx="12" fill="#131010" fillOpacity="0.4" stroke="#B7B1B1" strokeWidth="2" strokeDasharray="8 8" strokeOpacity="0.2" />
          <text x="330" y="35" fill="#B7B1B1" fontSize="12" fontFamily="monospace" letterSpacing="1" opacity="0.6">
            API_KEY SCOPED RESOURCES
          </text>

          {/* Edges */}
          {edges.map((edge, i) => {
            const sourceTable = tables.find(t => t.id === edge.from);
            const targetTable = tables.find(t => t.id === edge.to);

            const startX = sourceTable.x + TABLE_WIDTH;
            const startY = getFieldY(edge.from, edge.fromField);
            const endX = targetTable.x;
            const endY = getFieldY(edge.to, edge.toField);

            // Bezier curve control points
            const cpX1 = startX + Math.max(40, (endX - startX) / 2.5);
            const cpX2 = endX - Math.max(40, (endX - startX) / 2.5);

            const d = `M ${startX} ${startY} C ${cpX1} ${startY}, ${cpX2} ${endY}, ${endX} ${endY}`;

            return (
              <g key={`edge-${i}`}>
                {/* Background Line */}
                <path d={d} fill="none" stroke="#333" strokeWidth="3" />
                {/* Foreground Animated Line */}
                <path
                  d={d}
                  fill="none"
                  stroke={edge.color}
                  strokeWidth="2"
                  strokeDasharray={edge.dashed ? "4 6" : "6 6"}
                  className="animated-edge"
                  strokeOpacity="0.9"
                />
                {/* Connector Nodes */}
                <circle cx={startX} cy={startY} r="3" fill={edge.color} />
                <polygon points={`${endX-6},${endY-4} ${endX},${endY} ${endX-6},${endY+4}`} fill={edge.color} />
              </g>
            );
          })}

          {/* Tables */}
          {tables.map(table => {
            const tableHeight = 45 + (table.fields.length * 22) + 10;
            return (
              <g key={table.id} transform={`translate(${table.x}, ${table.y})`} className="table-group" filter="url(#shadow)">
                {/* Table Container */}
                <rect className="table-bg" width={TABLE_WIDTH} height={tableHeight} rx="6" fill="#1a1616" stroke="#2a2525" strokeWidth="1" />

                {/* Header */}
                <rect width={TABLE_WIDTH} height="40" rx="6" fill="#251f1f" />
                <path d={`M 0 34 L ${TABLE_WIDTH} 34 L ${TABLE_WIDTH} 40 L 0 40 Z`} fill="#251f1f" />
                <rect x="0" y="0" width="4" height="40" rx="2" fill={table.color} />

                <text x="14" y="18" fill="#F2EDED" fontFamily="sans-serif" fontSize="14" fontWeight="bold">
                  {table.title}
                </text>
                <text x="14" y="32" fill="#B7B1B1" fontFamily="monospace" fontSize="10" opacity="0.7">
                  {table.path}
                </text>

                {/* Fields */}
                {table.fields.map((field, idx) => (
                  <g key={idx} transform={`translate(0, ${45 + idx * 22})`}>
                    <rect x="1" y="0" width={TABLE_WIDTH-2} height="22" fill="transparent" className="hover:fill-[#ffffff05] transition-colors cursor-default" />

                    {/* Field Name */}
                    <text x="14" y="15" fill={field.isKey ? "#F2EDED" : "#B7B1B1"} fontFamily="monospace" fontSize="12" fontWeight={field.isKey ? "bold" : "normal"}>
                      {field.name}
                    </text>

                    {/* Field Type/Key Indicator */}
                    <text x={TABLE_WIDTH - 14} y="15" fill={field.isKey ? table.color : "#555"} fontFamily="monospace" fontSize="11" textAnchor="end" fontWeight="bold">
                      {field.type}
                    </text>
                  </g>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// --- Schema Table Component ---

const TypeIcon = ({ type }) => {
  switch(type) {
    case 'string': return <AlignLeft className="w-3 h-3 text-emerald-400" />;
    case 'number': return <Hash className="w-3 h-3 text-amber-400" />;
    case 'object': return <Braces className="w-3 h-3 text-[#3B82F6]" />;
    case 'array': return <List className="w-3 h-3 text-[#8B5CF6]" />;
    case 'boolean': return <Type className="w-3 h-3 text-amber-400" />;
    default: return <Type className="w-3 h-3 text-[#B7B1B1]" />;
  }
};

const SchemaTable = ({ fields }) => (
  <div className="border border-[#B7B1B1]/20 rounded-sm overflow-hidden bg-[#131010]">
    <div className="grid grid-cols-12 gap-4 p-3 bg-[#B7B1B1]/5 border-b border-[#B7B1B1]/20 text-xs font-mono text-[#B7B1B1]">
      <div className="col-span-4">FIELD</div>
      <div className="col-span-3">TYPE</div>
      <div className="col-span-5">DESCRIPTION</div>
    </div>
    <div className="divide-y divide-[#B7B1B1]/10">
      {fields.map((field, idx) => (
        <div key={idx} className="grid grid-cols-12 gap-4 p-3 text-sm items-start hover:bg-[#B7B1B1]/[0.02] transition-colors">
          <div className="col-span-4 font-mono text-[#F2EDED] break-words">{field.key}</div>
          <div className="col-span-3 flex items-center gap-1.5 font-mono text-[11px] text-[#B7B1B1]">
            <TypeIcon type={field.type} /> {field.type}
          </div>
          <div className="col-span-5 text-[#B7B1B1]/80 text-xs leading-relaxed">{field.desc}</div>
        </div>
      ))}
    </div>
  </div>
);

// --- Main Documentation Card ---

const CollectionDoc = ({ title, path, icon: Icon, description, fields, example }) => (
  <div className="mb-12 border border-[#B7B1B1]/30 bg-[#131010] rounded-sm relative overflow-hidden group">
    {/* Card Header */}
    <div className="p-6 border-b border-[#B7B1B1]/20 bg-gradient-to-r from-[#B7B1B1]/5 to-transparent">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-sm border border-[#B7B1B1]/30 bg-[#131010]">
            <Icon className="w-5 h-5 text-[#F2EDED]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#F2EDED]">{title}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-mono text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded-sm">PATH</span>
              <span className="text-sm font-mono text-[#B7B1B1]">{path}</span>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-[#B7B1B1] leading-relaxed max-w-3xl">
        {description}
      </p>
    </div>

    {/* Card Body: Schema & Example Side-by-Side */}
    <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#B7B1B1]/20">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4 text-xs font-mono text-[#B7B1B1]">
          <FolderTree className="w-3.5 h-3.5" /> SCHEMA DEFINITION
        </div>
        <SchemaTable fields={fields} />
      </div>
      <div className="p-6 bg-[#050404]">
        <JsonViewer data={example} />
      </div>
    </div>
  </div>
);

// --- Database Schema Data ---

const dbCollections = [
  {
    title: "Users Reference",
    path: "/users/{uid}",
    icon: Users,
    description: "The entry point for authentication. When a user logs in via Firebase Auth, their UID is used here to look up their assigned apiKey. This prevents users from accessing data they don't own.",
    fields: [
      { key: "apiKey", type: "string", desc: "The primary API key identifier associated with this user (e.g., 'key_1gfh5h803_w1znbt')." }
    ],
    example: {
      "IAeNZZRWRUfjTKiNvG0fVTPZNJm1": {
        "apiKey": "key_1gfh5h803_w1znbt"
      }
    }
  },
  {
    title: "Accounts & API Keys",
    path: "/{apiKey}",
    icon: Key,
    description: "The root of the account. Holds the user's overall credit balance, profile info, and a subcollection of raw, one-off email logs sent using this key.",
    fields: [
      { key: "createdAt", type: "string", desc: "ISO timestamp of account creation." },
      { key: "credit", type: "number", desc: "Available credits for sending emails." },
      { key: "email", type: "string", desc: "Owner's email address." },
      { key: "owner", type: "string", desc: "Owner's display name." },
      { key: "emails", type: "object", desc: "Sub-node containing individual email send logs mapped by push ID." }
    ],
    example: {
      "key_1gfh5h803_w1znbt": {
        "createdAt": "2026-02-21T08:24:59.609Z",
        "credit": 1000,
        "email": "a_belmehnouf@estin.dz",
        "owner": "Ahmed BELMEHNOUF",
        "uid": "IAeNZZRWRUfjTKiNvG0fVTPZNJm1"
      }
    }
  },
  {
    title: "Analytics Profile",
    path: "/analytics/{apiKey}",
    icon: Info,
    description: "Metadata used primarily for admin panels or internal app logic to determine a user's role without querying the heavy root API key object.",
    fields: [
      { key: "registeredAt", type: "string", desc: "Timestamp of registration." },
      { key: "role", type: "string", desc: "User role (e.g., 'student', 'developer')." },
      { key: "uid", type: "string", desc: "The Firebase Auth UID." }
    ],
    example: {
      "key_1nwpaj4oz_vccrgu": {
        "registeredAt": "2026-02-20T20:27:21.486Z",
        "role": "developer",
        "uid": "dYL2N5WKSXROeKNhf2p0eTjnJB82"
      }
    }
  },
  {
    title: "Audiences (Contact Groups)",
    path: "/audiences/{apiKey}/{groupId}",
    icon: UsersRound,
    description: "Stores reusable lists of contacts. These are used in Workflows to send bulk emails to specific groups.",
    fields: [
      { key: "name", type: "string", desc: "Display name of the audience." },
      { key: "createdAt", type: "string", desc: "When the group was created." },
      { key: "icon", type: "string", desc: "URL or string for the group's icon." },
      { key: "contacts", type: "array", desc: "Array of contact objects. Contacts can have dynamic keys (email, name, phone, reason, etc)." }
    ],
    example: {
      "grp_1771805637916_6zpg2pt": {
        "name": "2cp2",
        "createdAt": "2026-02-23T00:13:57.916Z",
        "contacts": [
          {
            "email": "untitledmaster01@gmail.com",
            "name": "Untitled Master 01",
            "phone_number": "+213600000001",
            "reason": "Account registration"
          }
        ]
      }
    }
  },
  {
    title: "Workflows (Canvas Automation)",
    path: "/workflows/{apiKey}/{workflowId}",
    icon: GitBranch,
    description: "Saves the React Flow visual canvas data. Defines how nodes (credentials, subjects, body, audience) are connected together to form an automated email sequence.",
    fields: [
      { key: "name", type: "string", desc: "Name of the workflow." },
      { key: "description", type: "string", desc: "Optional user description." },
      { key: "nodes", type: "array", desc: "React Flow nodes containing types, positions, and block data (like Google tokens, HTML body)." },
      { key: "edges", type: "array", desc: "React Flow edges connecting the nodes." }
    ],
    example: {
      "-OlzIS_CpeLpLLhBIF6_": {
        "name": "Phone test",
        "description": "Small phone test",
        "createdAt": "2026-02-21T08:25:34.367Z",
        "nodeCount": 5,
        "nodes": [
          {
            "id": "auth-1",
            "type": "auth",
            "position": { "x": 50, "y": 240 },
            "data": { "label": "Credentials" }
          }
        ],
        "edges": [
          {
            "id": "e1",
            "source": "auth-1",
            "target": "send-1"
          }
        ]
      }
    }
  },
  {
    title: "Newsletters Configuration",
    path: "/newsletters/{apiKey}/{newsletterId}",
    icon: Mail,
    description: "Settings and branding for public-facing newsletters. This dictates how the public subscribe page looks.",
    fields: [
      { key: "title", type: "string", desc: "Newsletter display name." },
      { key: "slug", type: "string", desc: "Unique URL identifier used for public routing." },
      { key: "tagline", type: "string", desc: "Short description shown to subscribers." },
      { key: "accentColor", type: "string", desc: "Hex color for public page branding." },
      { key: "subscriberCount", type: "number", desc: "Total active subscribers." }
    ],
    example: {
      "-OmBDNLVpLe3ft-74vof": {
        "title": "Ahmed",
        "slug": "ahmed",
        "tagline": "ahmed is a cool guy with a cool newsletter",
        "accentColor": "#00f094",
        "subscriberCount": 1,
        "sendCount": 4
      }
    }
  },
  {
    title: "Newsletter Subscribers",
    path: "/newsletterSubscribers/{apiKey}/{newsletterId}/{subscriberId}",
    icon: UserPlus,
    description: "Tracks individual people who have opted into a specific newsletter.",
    fields: [
      { key: "email", type: "string", desc: "Subscriber's email address." },
      { key: "name", type: "string", desc: "Subscriber's name (optional)." },
      { key: "source", type: "string", desc: "Where they subscribed from (e.g., 'public')." },
      { key: "unsubscribeToken", type: "string", desc: "Unique secure hash used for 1-click unsubscribe links." }
    ],
    example: {
      "-OmBXu3DTfPdk2pvmOWB": {
        "email": "untitledmaster01@gmail.com",
        "name": "Coolguy",
        "source": "public",
        "subscribedAt": "2026-02-23T22:08:07.537Z",
        "unsubscribeToken": "e19f3215a41349fcb306b977be49efd7"
      }
    }
  },
  {
    title: "Newsletter Sends (History)",
    path: "/newsletterSends/{apiKey}/{newsletterId}/{sendId}",
    icon: Send,
    description: "A log of all broadcast campaigns sent out for a specific newsletter.",
    fields: [
      { key: "subject", type: "string", desc: "The email subject line used for the broadcast." },
      { key: "sentAt", type: "string", desc: "Timestamp when the broadcast was triggered." },
      { key: "sentCount", type: "number", desc: "Number of successful email deliveries." }
    ],
    example: {
      "-OmBIqVItjJvyCLlLgKs": {
        "sentAt": "2026-02-23T21:02:20.779Z",
        "sentCount": 1,
        "subject": "ggggg"
      }
    }
  },
  {
    title: "Public Slugs Reverse-Index",
    path: "/newsletterPublicSlugs/{slug}",
    icon: Link,
    description: "A globally readable index. Because Firebase queries require knowing the path, this allows the app to take a public URL (e.g., /newsletter/ahmed) and instantly find which apiKey and newsletterId it belongs to.",
    fields: [
      { key: "apiKey", type: "string", desc: "The API key of the newsletter owner." },
      { key: "newsletterId", type: "string", desc: "The ID of the actual newsletter configuration object." }
    ],
    example: {
      "ahmed": {
        "apiKey": "key_vb20zt7xs_ye9tr8",
        "newsletterId": "-OmBDNLVpLe3ft-74vof"
      },
      "zakoni": {
        "apiKey": "key_1gfh5h803_w1znbt",
        "newsletterId": "-OmB7YgKHp1McgGBDPjk"
      }
    }
  }
];

// --- Main Component ---

export default function App() {
  return (
    <div className="min-h-screen font-sans text-[#F2EDED] bg-[#131010] selection:bg-[#B7B1B1] selection:text-[#131010]">
      <DotPattern />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col min-h-screen border-x border-[#B7B1B1]/20 bg-[#131010] shadow-2xl shadow-black">

        {/* Header */}
        <header className="py-8 border-b border-[#B7B1B1]/30 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F2EDED] text-[#131010] flex items-center justify-center rounded-sm">
              <Database className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">0utmail<span className="text-[#B7B1B1]">Data</span></h1>
              <p className="text-[10px] font-mono text-[#B7B1B1]">REALTIME DB DOCUMENTATION</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge>Firebase</Badge>
            <Badge>NoSQL</Badge>
          </div>
        </header>

        <main className="flex-grow py-12">

          {/* Intro Section */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Database Architecture</h1>

            <div className="p-6 border border-[#B7B1B1]/20 bg-[#B7B1B1]/5 rounded-sm max-w-4xl text-[#B7B1B1] leading-relaxed text-sm">
              <p className="mb-4">
                The 0utmail database utilizes a flat, ER-styled NoSQL structure in Firebase Realtime Database.
                Instead of deeply nesting collections inside one another, the architecture relies on <strong className="text-[#F2EDED]">apiKey-centric routing</strong>.
              </p>
              <p>
                Almost every major collection (Workflows, Audiences, Newsletters) sits at the root level, but their first child node is always the <span className="font-mono text-emerald-400 bg-emerald-400/10 px-1 rounded">apiKey</span>.
                This design choice ensures incredibly fast read times, makes indexing highly efficient, and allows Firebase Security Rules to strictly isolate data based on ownership.
              </p>
            </div>
          </div>

          {/* ER-Style Database Diagram */}
          <DatabaseDiagram />

          {/* Schema Definitions List */}
          <div className="space-y-4 max-w-5xl mx-auto mt-12">
            {dbCollections.map((collection, idx) => (
              <CollectionDoc key={idx} {...collection} />
            ))}
          </div>

        </main>

        {/* Footer */}
        <footer className="py-8 border-t border-[#B7B1B1]/30 text-center">
          <p className="text-xs font-mono text-[#B7B1B1]">
            0UTMAIL • DATABASE STRUCTURE DOCUMENTATION
          </p>
        </footer>

      </div>
    </div>
  );
}
