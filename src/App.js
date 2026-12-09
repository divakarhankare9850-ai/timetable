import React, { useState, useEffect, useMemo, useRef } from 'react';

// ============================================================================
// SELF-CONTAINED SVG ICONS (ZERO EXTERNAL PACKAGE DEPENDENCIES FOR STACKBLITZ)
// ============================================================================

const Icon = ({ children, className = 'w-4 h-4' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

const CalendarIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </Icon>
);

const ClockIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </Icon>
);

const SearchIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </Icon>
);

const PrinterIcon = ({ className }) => (
  <Icon className={className}>
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </Icon>
);

const DownloadIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </Icon>
);

const BookOpenIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </Icon>
);

const UsersIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);

const BriefcaseIcon = ({ className }) => (
  <Icon className={className}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </Icon>
);

const CoffeeIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
    <line x1="6" y1="1" x2="6" y2="4" />
    <line x1="10" y1="1" x2="10" y2="4" />
    <line x1="14" y1="1" x2="14" y2="4" />
  </Icon>
);

const SparklesIcon = ({ className }) => (
  <Icon className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </Icon>
);

const CheckCircleIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </Icon>
);

const XIcon = ({ className }) => (
  <Icon className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </Icon>
);

const FilterIcon = ({ className }) => (
  <Icon className={className}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </Icon>
);

const GraduationCapIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </Icon>
);

const AwardIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </Icon>
);

const LayersIcon = ({ className }) => (
  <Icon className={className}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </Icon>
);

const ChevronRightIcon = ({ className }) => (
  <Icon className={className}>
    <polyline points="9 18 15 12 9 6" />
  </Icon>
);

const InfoIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </Icon>
);

const BellIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </Icon>
);

const EditIcon = ({ className }) => (
  <Icon className={className}>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </Icon>
);

const CheckIcon = ({ className }) => (
  <Icon className={className}>
    <polyline points="20 6 9 17 4 12" />
  </Icon>
);

const TrendingUpIcon = ({ className }) => (
  <Icon className={className}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </Icon>
);

const SunIcon = ({ className }) => (
  <Icon className={className}>
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </Icon>
);

// ============================================================================
// STRUCTURED TIMETABLE DATA (EXACT REFERENCE SCHEDULE)
// ============================================================================

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const SHORT_DAYS = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
};

const TIME_SLOTS = [
  {
    id: 'slot-1',
    label: '09:40 AM – 10:40 AM',
    shortLabel: '09:40 – 10:40',
    period: 1,
    type: 'class',
  },
  {
    id: 'slot-2',
    label: '10:40 AM – 11:40 AM',
    shortLabel: '10:40 – 11:40',
    period: 2,
    type: 'class',
  },
  {
    id: 'recess-1',
    label: '11:40 AM – 11:50 AM',
    shortLabel: '11:40 – 11:50',
    title: 'Short Recess',
    duration: '10 Mins',
    type: 'recess',
  },
  {
    id: 'slot-3',
    label: '11:50 AM – 12:50 PM',
    shortLabel: '11:50 – 12:50',
    period: 3,
    type: 'class',
  },
  {
    id: 'slot-4',
    label: '12:50 PM – 01:50 PM',
    shortLabel: '12:50 – 01:50',
    period: 4,
    type: 'class',
  },
  {
    id: 'recess-2',
    label: '01:50 PM – 02:30 PM',
    shortLabel: '01:50 – 02:30',
    title: 'Long Recess',
    duration: '40 Mins',
    type: 'recess',
  },
  {
    id: 'slot-5',
    label: '02:30 PM – 03:30 PM',
    shortLabel: '02:30 – 03:30',
    period: 5,
    type: 'class',
  },
  {
    id: 'slot-6',
    label: '03:30 PM – 04:30 PM',
    shortLabel: '03:30 – 04:30',
    period: 6,
    type: 'class',
  },
  {
    id: 'slot-7',
    label: '04:30 PM – 05:30 PM',
    shortLabel: '04:30 – 05:30',
    period: 7,
    type: 'class',
  },
];

const FACULTY_DIRECTORY = [
  {
    code: 'PSP',
    role: 'Core & Elective Faculty',
    subjects: ['MBL659', 'MBL664'],
  },
  { code: 'SRP', role: 'Core Course Faculty', subjects: ['MBL658'] },
  { code: 'HSD', role: 'Specialization Faculty', subjects: ['MBL617'] },
  {
    code: 'VSS',
    role: 'Finance & Modeling Faculty',
    subjects: ['MBL612', 'Financial Modeling'],
  },
  {
    code: 'VRP',
    role: 'Core & Specialization Faculty',
    subjects: ['MBL657', 'MBL618'],
  },
  {
    code: 'ASB',
    role: 'Core & Elective Faculty',
    subjects: ['MBL659', 'MBL661', 'MBL664'],
  },
  {
    code: 'KDG',
    role: 'Core & Specialization Faculty',
    subjects: ['MBL657', 'MBL619'],
  },
  {
    code: 'SYM',
    role: 'Specialization Faculty',
    subjects: ['MBL619', 'MBL614'],
  },
  { code: 'VSG', role: 'Core Course Faculty', subjects: ['MBL660'] },
  { code: 'PSJ', role: 'Core Course Faculty', subjects: ['MBL661'] },
];

const SUBJECT_CATALOG = [
  { code: 'MBL612', category: 'Specialization / Parallel', faculty: ['VSS'] },
  { code: 'MBL614', category: 'Specialization / Parallel', faculty: ['SYM'] },
  { code: 'MBL617', category: 'Specialization / Parallel', faculty: ['HSD'] },
  { code: 'MBL618', category: 'Specialization / Parallel', faculty: ['VRP'] },
  {
    code: 'MBL619',
    category: 'Specialization / Parallel',
    faculty: ['SYM', 'KDG'],
  },
  { code: 'MBL657', category: 'Core Lecture', faculty: ['VRP', 'KDG'] },
  { code: 'MBL658', category: 'Core Lecture', faculty: ['SRP'] },
  { code: 'MBL659', category: 'Core Lecture', faculty: ['PSP', 'ASB'] },
  { code: 'MBL660', category: 'Core Lecture', faculty: ['VSG'] },
  { code: 'MBL661', category: 'Core Lecture', faculty: ['PSJ', 'ASB'] },
  {
    code: 'MBL664',
    category: 'Specialization / Parallel',
    faculty: ['PSP', 'ASB'],
  },
  {
    code: 'Financial Modeling',
    category: 'Applied Lab / Workshop',
    faculty: ['VSS'],
  },
];

/**
 * Exact Schedule Matrix mapped by [slotId][day].
 * Merged cells on Saturday carry `rowSpan > 1` on their starting row and `merged: true` on subsequent rows
 * so neither desktop grid/table nor mobile day view duplicates merged entries.
 */
const SCHEDULE_MATRIX = {
  'slot-1': {
    Monday: {
      id: 'mon-1',
      type: 'regular',
      code: 'MBL659',
      faculty: ['PSP'],
      displayTitle: 'MBL659',
      displaySub: 'PSP',
      timeRange: '09:40 AM – 10:40 AM',
      duration: '1 Hour',
    },
    Tuesday: {
      id: 'tue-1',
      type: 'regular',
      code: 'MBL657',
      faculty: ['KDG'],
      displayTitle: 'MBL657',
      displaySub: 'KDG',
      timeRange: '09:40 AM – 10:40 AM',
      duration: '1 Hour',
    },
    Wednesday: {
      id: 'wed-1',
      type: 'regular',
      code: 'MBL660',
      faculty: ['VSG'],
      displayTitle: 'MBL660',
      displaySub: 'VSG',
      timeRange: '09:40 AM – 10:40 AM',
      duration: '1 Hour',
    },
    Thursday: {
      id: 'thu-1',
      type: 'regular',
      code: 'MBL660',
      faculty: ['VSG'],
      displayTitle: 'MBL660',
      displaySub: 'VSG',
      timeRange: '09:40 AM – 10:40 AM',
      duration: '1 Hour',
    },
    Friday: {
      id: 'fri-1',
      type: 'regular',
      code: 'MBL661',
      faculty: ['PSJ'],
      displayTitle: 'MBL661',
      displaySub: 'PSJ',
      timeRange: '09:40 AM – 10:40 AM',
      duration: '1 Hour',
    },
    Saturday: {
      id: 'sat-1-2',
      type: 'guest',
      code: 'Guest Lecture',
      faculty: ['Industry Speaker'],
      displayTitle: 'Guest Lecture',
      displaySub: '09:40 AM – 11:40 AM',
      timeRange: '09:40 AM – 11:40 AM',
      duration: '2 Hours (Merged Session)',
      rowSpan: 2,
    },
  },
  'slot-2': {
    Monday: {
      id: 'mon-2',
      type: 'regular',
      code: 'MBL658',
      faculty: ['SRP'],
      displayTitle: 'MBL658',
      displaySub: 'SRP',
      timeRange: '10:40 AM – 11:40 AM',
      duration: '1 Hour',
    },
    Tuesday: {
      id: 'tue-2',
      type: 'split',
      code: 'MBL619 / MBL612',
      sessions: [
        { code: 'MBL619', faculty: 'SYM' },
        { code: 'MBL612', faculty: 'VSS' },
      ],
      faculty: ['SYM', 'VSS'],
      displayTitle: 'MBL619 (SYM) / MBL612 (VSS)',
      timeRange: '10:40 AM – 11:40 AM',
      duration: '1 Hour',
    },
    Wednesday: {
      id: 'wed-2',
      type: 'regular',
      code: 'MBL661',
      faculty: ['PSJ'],
      displayTitle: 'MBL661',
      displaySub: 'PSJ',
      timeRange: '10:40 AM – 11:40 AM',
      duration: '1 Hour',
    },
    Thursday: {
      id: 'thu-2',
      type: 'split',
      code: 'MBL619 / MBL612',
      sessions: [
        { code: 'MBL619', faculty: 'SYM' },
        { code: 'MBL612', faculty: 'VSS' },
      ],
      faculty: ['SYM', 'VSS'],
      displayTitle: 'MBL619 (SYM) / MBL612 (VSS)',
      timeRange: '10:40 AM – 11:40 AM',
      duration: '1 Hour',
    },
    Friday: {
      id: 'fri-2',
      type: 'regular',
      code: 'MBL657',
      faculty: ['VRP'],
      displayTitle: 'MBL657',
      displaySub: 'VRP',
      timeRange: '10:40 AM – 11:40 AM',
      duration: '1 Hour',
    },
    Saturday: {
      merged: true,
      parentId: 'sat-1-2',
    },
  },
  'slot-3': {
    Monday: {
      id: 'mon-3',
      type: 'split',
      code: 'MBL617 / MBL612',
      sessions: [
        { code: 'MBL617', faculty: 'HSD' },
        { code: 'MBL612', faculty: 'VSS' },
      ],
      faculty: ['HSD', 'VSS'],
      displayTitle: 'MBL617 (HSD) / MBL612 (VSS)',
      timeRange: '11:50 AM – 12:50 PM',
      duration: '1 Hour',
    },
    Tuesday: {
      id: 'tue-3',
      type: 'split',
      code: 'MBL614 / MBL617',
      sessions: [
        { code: 'MBL614', faculty: 'SYM' },
        { code: 'MBL617', faculty: 'HSD' },
      ],
      faculty: ['SYM', 'HSD'],
      displayTitle: 'MBL614 (SYM) / MBL617 (HSD)',
      timeRange: '11:50 AM – 12:50 PM',
      duration: '1 Hour',
    },
    Wednesday: {
      id: 'wed-3',
      type: 'split',
      code: 'MBL618 / MBL612',
      sessions: [
        { code: 'MBL618', faculty: 'VRP' },
        { code: 'MBL612', faculty: 'VSS' },
      ],
      faculty: ['VRP', 'VSS'],
      displayTitle: 'MBL618 (VRP) / MBL612 (VSS)',
      timeRange: '11:50 AM – 12:50 PM',
      duration: '1 Hour',
    },
    Thursday: {
      id: 'thu-3',
      type: 'split',
      code: 'MBL614 / MBL618',
      sessions: [
        { code: 'MBL614', faculty: 'SYM' },
        { code: 'MBL618', faculty: 'VRP' },
      ],
      faculty: ['SYM', 'VRP'],
      displayTitle: 'MBL614 (SYM) / MBL618 (VRP)',
      timeRange: '11:50 AM – 12:50 PM',
      duration: '1 Hour',
    },
    Friday: {
      id: 'fri-3',
      type: 'regular',
      code: 'MBL661',
      faculty: ['ASB'],
      displayTitle: 'MBL661',
      displaySub: 'ASB',
      timeRange: '11:50 AM – 12:50 PM',
      duration: '1 Hour',
    },
    Saturday: {
      id: 'sat-3-4',
      type: 'guest',
      code: 'Guest Lecture',
      faculty: ['Industry Speaker'],
      displayTitle: 'Guest Lecture',
      displaySub: '11:50 AM – 01:50 PM',
      timeRange: '11:50 AM – 01:50 PM',
      duration: '2 Hours (Merged Session)',
      rowSpan: 2,
    },
  },
  'slot-4': {
    Monday: {
      id: 'mon-4',
      type: 'split',
      code: 'MBL618 / MBL664',
      sessions: [
        { code: 'MBL618', faculty: 'VRP' },
        { code: 'MBL664', faculty: 'PSP' },
      ],
      faculty: ['VRP', 'PSP'],
      displayTitle: 'MBL618 (VRP) / MBL664 (PSP)',
      timeRange: '12:50 PM – 01:50 PM',
      duration: '1 Hour',
    },
    Tuesday: {
      id: 'tue-4',
      type: 'split',
      code: 'MBL614 / MBL618',
      sessions: [
        { code: 'MBL614', faculty: 'SYM' },
        { code: 'MBL618', faculty: 'VRP' },
      ],
      faculty: ['SYM', 'VRP'],
      displayTitle: 'MBL614 (SYM) / MBL618 (VRP)',
      timeRange: '12:50 PM – 01:50 PM',
      duration: '1 Hour',
    },
    Wednesday: {
      id: 'wed-4',
      type: 'split',
      code: 'MBL617 / MBL664',
      sessions: [
        { code: 'MBL617', faculty: 'HSD' },
        { code: 'MBL664', faculty: 'ASB' },
      ],
      faculty: ['HSD', 'ASB'],
      displayTitle: 'MBL617 (HSD) / MBL664 (ASB)',
      timeRange: '12:50 PM – 01:50 PM',
      duration: '1 Hour',
    },
    Thursday: {
      id: 'thu-4',
      type: 'split',
      code: 'MBL614 / MBL619',
      sessions: [
        { code: 'MBL614', faculty: 'SYM' },
        { code: 'MBL619', faculty: 'KDG' },
      ],
      faculty: ['SYM', 'KDG'],
      displayTitle: 'MBL614 (SYM) / MBL619 (KDG)',
      timeRange: '12:50 PM – 01:50 PM',
      duration: '1 Hour',
    },
    Friday: {
      id: 'fri-4',
      type: 'split',
      code: 'MBL617 / MBL664',
      sessions: [
        { code: 'MBL617', faculty: 'HSD' },
        { code: 'MBL664', faculty: 'PSP' },
      ],
      faculty: ['HSD', 'PSP'],
      displayTitle: 'MBL617 (HSD) / MBL664 (PSP)',
      timeRange: '12:50 PM – 01:50 PM',
      duration: '1 Hour',
    },
    Saturday: {
      merged: true,
      parentId: 'sat-3-4',
    },
  },
  'slot-5': {
    Monday: {
      id: 'mon-5',
      type: 'regular',
      code: 'MBL659',
      faculty: ['ASB'],
      displayTitle: 'MBL659',
      displaySub: 'ASB',
      timeRange: '02:30 PM – 03:30 PM',
      duration: '1 Hour',
    },
    Tuesday: {
      id: 'tue-5',
      type: 'split',
      code: 'MBL619 / MBL664',
      sessions: [
        { code: 'MBL619', faculty: 'KDG' },
        { code: 'MBL664', faculty: 'ASB' },
      ],
      faculty: ['KDG', 'ASB'],
      displayTitle: 'MBL619 (KDG) / MBL664 (ASB)',
      timeRange: '02:30 PM – 03:30 PM',
      duration: '1 Hour',
    },
    Wednesday: {
      id: 'wed-5',
      type: 'regular',
      code: 'MBL658',
      faculty: ['SRP'],
      displayTitle: 'MBL658',
      displaySub: 'SRP',
      timeRange: '02:30 PM – 03:30 PM',
      duration: '1 Hour',
    },
    Thursday: {
      id: 'thu-5',
      type: 'regular',
      code: 'MBL661',
      faculty: ['ASB'],
      displayTitle: 'MBL661',
      displaySub: 'ASB',
      timeRange: '02:30 PM – 03:30 PM',
      duration: '1 Hour',
    },
    Friday: {
      id: 'fri-5',
      type: 'regular',
      code: 'MBL660',
      faculty: ['VSG'],
      displayTitle: 'MBL660',
      displaySub: 'VSG',
      timeRange: '02:30 PM – 03:30 PM',
      duration: '1 Hour',
    },
    Saturday: {
      id: 'sat-5-7',
      type: 'project',
      code: 'Project Work',
      faculty: ['Project Mentors'],
      displayTitle: 'Project Work',
      displaySub: '02:30 PM – 05:30 PM',
      timeRange: '02:30 PM – 05:30 PM',
      duration: '3 Hours (Merged Block)',
      rowSpan: 3,
    },
  },
  'slot-6': {
    Monday: {
      id: 'mon-6',
      type: 'regular',
      code: 'MBL657',
      faculty: ['VRP'],
      displayTitle: 'MBL657',
      displaySub: 'VRP',
      timeRange: '03:30 PM – 04:30 PM',
      duration: '1 Hour',
    },
    Tuesday: {
      id: 'tue-6',
      type: 'regular',
      code: 'MBL660',
      faculty: ['VSG'],
      displayTitle: 'MBL660',
      displaySub: 'VSG',
      timeRange: '03:30 PM – 04:30 PM',
      duration: '1 Hour',
    },
    Wednesday: {
      id: 'wed-6',
      type: 'regular',
      code: 'MBL659',
      faculty: ['ASB'],
      displayTitle: 'MBL659',
      displaySub: 'ASB',
      timeRange: '03:30 PM – 04:30 PM',
      duration: '1 Hour',
    },
    Thursday: {
      id: 'thu-6',
      type: 'regular',
      code: 'MBL659',
      faculty: ['PSP'],
      displayTitle: 'MBL659',
      displaySub: 'PSP',
      timeRange: '03:30 PM – 04:30 PM',
      duration: '1 Hour',
    },
    Friday: {
      id: 'fri-6',
      type: 'regular',
      code: 'MBL658',
      faculty: ['SRP'],
      displayTitle: 'MBL658',
      displaySub: 'SRP',
      timeRange: '03:30 PM – 04:30 PM',
      duration: '1 Hour',
    },
    Saturday: {
      merged: true,
      parentId: 'sat-5-7',
    },
  },
  'slot-7': {
    Monday: {
      id: 'mon-7',
      type: 'free',
      code: 'Free',
      faculty: [],
      displayTitle: 'Free',
      displaySub: 'Self Study / Library',
      timeRange: '04:30 PM – 05:30 PM',
      duration: '1 Hour',
    },
    Tuesday: {
      id: 'tue-7',
      type: 'free',
      code: 'Free',
      faculty: [],
      displayTitle: 'Free',
      displaySub: 'Self Study / Library',
      timeRange: '04:30 PM – 05:30 PM',
      duration: '1 Hour',
    },
    Wednesday: {
      id: 'wed-7',
      type: 'free',
      code: 'Free',
      faculty: [],
      displayTitle: 'Free',
      displaySub: 'Self Study / Library',
      timeRange: '04:30 PM – 05:30 PM',
      duration: '1 Hour',
    },
    Thursday: {
      id: 'thu-7',
      type: 'modeling',
      code: 'Financial Modeling',
      faculty: ['VSS'],
      displayTitle: 'Financial Modeling',
      displaySub: 'VSS',
      timeRange: '04:30 PM – 05:30 PM',
      duration: '1 Hour',
    },
    Friday: {
      id: 'fri-7',
      type: 'modeling',
      code: 'Financial Modeling',
      faculty: ['VSS'],
      displayTitle: 'Financial Modeling',
      displaySub: 'VSS',
      timeRange: '04:30 PM – 05:30 PM',
      duration: '1 Hour',
    },
    Saturday: {
      merged: true,
      parentId: 'sat-5-7',
    },
  },
};

const FILTER_TYPES = [
  { id: 'all', label: 'All Sessions' },
  { id: 'regular', label: 'Core Lectures' },
  { id: 'split', label: 'Electives / Parallel' },
  { id: 'modeling', label: 'Financial Modeling' },
  { id: 'guest', label: 'Guest Lectures' },
  { id: 'project', label: 'Project Work' },
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Smooth transition flag once Tailwind CSS CDN has loaded & parsed
  const [stylesReady, setStylesReady] = useState(() => {
    if (typeof window === 'undefined') return true;
    return Boolean(window.tailwind || document.getElementById('tailwind-cdn'));
  });

  // Automatically inject Tailwind CSS Play CDN for blank StackBlitz templates
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.tailwind) {
      setStylesReady(true);
      return;
    }

    let script = document.getElementById('tailwind-cdn');
    if (!script) {
      script = document.createElement('script');
      script.id = 'tailwind-cdn';
      script.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(script);
    }

    const handleLoad = () => {
      // Allow a single animation frame for Tailwind Play CDN to compile DOM classes
      requestAnimationFrame(() => {
        setTimeout(() => setStylesReady(true), 60);
      });
    };

    script.addEventListener('load', handleLoad);
    // Safety fallback in case Tailwind is already compiled via PostCSS or cached
    const fallbackTimer = setTimeout(() => setStylesReady(true), 600);

    return () => {
      script.removeEventListener('load', handleLoad);
      clearTimeout(fallbackTimer);
    };
  }, []);

  // System date & current day detection
  const [now, setNow] = useState(() => new Date());
  const todayDayName = useMemo(() => {
    const dayIndex = now.getDay(); // 0 = Sunday, 1 = Monday ... 6 = Saturday
    const map = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
    return map[dayIndex];
  }, [now]);

  // Responsive viewport detection so mobile defaults smoothly to a day-focused view
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  // Selected view: 'Weekly' or specific day ('Monday'..'Saturday')
  const [selectedView, setSelectedView] = useState(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      const dayIndex = new Date().getDay();
      const map = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ];
      const current = map[dayIndex];
      return DAYS.includes(current) ? current : 'Monday';
    }
    return 'Weekly';
  });

  // Search & Category filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTypeFilter, setActiveTypeFilter] = useState('all');

  // Editable Academic Term Badge
  const [academicTerm, setAcademicTerm] = useState('AY 2026–27 • Semester III');
  const [isEditingTerm, setIsEditingTerm] = useState(false);

  // Modal & Toast Feedback states
  const [selectedSession, setSelectedSession] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const timetableRef = useRef(null);

  // Live clock update every minute
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  // Track window resize for responsive UX
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-dismiss toast notifications
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 4200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Formatted current date string
  const formattedDate = useMemo(() => {
    return now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }, [now]);

  // Accurate schedule statistics computed directly from SCHEDULE_MATRIX
  const stats = useMemo(() => {
    let regularCount = 0;
    let splitCount = 0;
    let modelingCount = 0;
    let guestHours = 0;
    let projectHours = 0;

    Object.values(SCHEDULE_MATRIX).forEach((dayMap) => {
      Object.values(dayMap).forEach((entry) => {
        if (!entry || entry.merged) return;
        if (entry.type === 'regular') regularCount += 1;
        if (entry.type === 'split') splitCount += 1;
        if (entry.type === 'modeling') modelingCount += 1;
        if (entry.type === 'guest') guestHours += 2;
        if (entry.type === 'project') projectHours += 3;
      });
    });

    return {
      totalLectureSlots: regularCount + splitCount + modelingCount,
      regularCount,
      splitCount,
      modelingCount,
      guestHours,
      projectHours,
    };
  }, []);

  // Helper to evaluate whether a session matches current search & type filters
  const isSessionMatched = (session) => {
    if (!session || session.merged) return true;

    const query = searchQuery.trim().toLowerCase();
    const hasSearch = query.length > 0;
    const hasTypeFilter = activeTypeFilter !== 'all';

    if (!hasSearch && !hasTypeFilter) return true;

    let typeMatch = true;
    if (hasTypeFilter) {
      typeMatch = session.type === activeTypeFilter;
    }

    let searchMatch = true;
    if (hasSearch) {
      const searchableText = [
        session.code,
        session.displayTitle,
        session.displaySub,
        ...(session.faculty || []),
        ...(session.sessions
          ? session.sessions.map((s) => `${s.code} ${s.faculty}`)
          : []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      searchMatch = searchableText.includes(query);
    }

    return typeMatch && searchMatch;
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 || activeTypeFilter !== 'all';

  // Print Handler
  const handlePrint = () => {
    setSelectedView('Weekly');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  // Client-Side PDF Download Handler (dynamically loads html2pdf.js from CDN with print-to-PDF fallback)
  const handleDownloadPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setSelectedView('Weekly');
    setToastMessage('Preparing high-resolution PDF schedule...');

    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        if (window.html2pdf) {
          resolve(window.html2pdf);
          return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = () => resolve(window.html2pdf);
        script.onerror = reject;
        document.head.appendChild(script);
      });

    try {
      await loadScript(
        'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js'
      );

      await new Promise((r) => setTimeout(r, 250));

      const element = timetableRef.current;
      if (!element || !window.html2pdf) {
        throw new Error('Export target unavailable');
      }

      const opt = {
        margin: [0.3, 0.3, 0.3, 0.3],
        filename: `MBA_Class_Timetable_${academicTerm.replace(
          /[^a-zA-Z0-9]/g,
          '_'
        )}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'landscape' },
      };

      await window.html2pdf().set(opt).from(element).save();
      setToastMessage('MBA Class Timetable PDF downloaded successfully.');
    } catch (err) {
      setToastMessage('Opening print dialog — select "Save as PDF" to export.');
      setTimeout(() => window.print(), 350);
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Quick filter helper from modal or directory
  const applyQuickFilter = (term) => {
    setSearchQuery(term);
    setActiveTypeFilter('all');
    setSelectedSession(null);
    if (timetableRef.current) {
      timetableRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div
      style={{
        opacity: stylesReady ? 1 : 0,
        transition: 'opacity 0.28s ease-out',
      }}
      className="min-h-screen bg-[#F8FAFC] text-[#0B192C] selection:bg-teal-500/20 selection:text-teal-900"
    >
      {/* Embedded Custom CSS & Typography */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        :root {
          --navy-deep: #0B192C;
          --navy-mid: #102542;
          --teal-primary: #0D9488;
          --teal-bright: #14B8A6;
          --gold-accent: #D97706;
          --gold-soft: #F59E0B;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #F8FAFC;
          color: #0B192C;
          overflow-x: hidden;
          margin: 0;
        }

        h1, h2, h3, h4, .font-heading {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Hero Mesh Gradient */
        .hero-mesh {
          background-color: #0B192C;
          background-image:
            radial-gradient(at 12% 18%, rgba(13, 148, 136, 0.34) 0px, transparent 52%),
            radial-gradient(at 88% 12%, rgba(245, 158, 11, 0.16) 0px, transparent 48%),
            radial-gradient(at 72% 88%, rgba(20, 184, 166, 0.22) 0px, transparent 55%),
            linear-gradient(135deg, #0B192C 0%, #102542 55%, #0F2E3D 100%);
        }

        /* Subtle Architectural Grid Pattern Overlay */
        .bg-grid-subtle {
          background-size: 32px 32px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
        }

        /* Glassmorphism Utilities */
        .glass-header {
          background: rgba(255, 255, 255, 0.88);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .glass-card-dark {
          background: rgba(255, 255, 255, 0.07);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        /* Smooth Session Card Micro-interactions */
        .session-card {
          transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.22s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.22s ease,
                      opacity 0.22s ease;
        }

        .session-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px -6px rgba(11, 25, 44, 0.12), 0 4px 10px -3px rgba(13, 148, 136, 0.08);
        }

        .session-card:active {
          transform: translateY(0px);
        }

        /* Recess Diagonal Stripe Pattern */
        .recess-strip {
          background: repeating-linear-gradient(
            -45deg,
            rgba(241, 245, 249, 0.9),
            rgba(241, 245, 249, 0.9) 10px,
            rgba(226, 232, 240, 0.55) 10px,
            rgba(226, 232, 240, 0.55) 20px
          );
        }

        /* Custom Scrollbar */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes pulseSlow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.2); }
        }

        .animate-pulse-slow {
          animation: pulseSlow 2.4s infinite ease-in-out;
        }

        /* Dedicated Print Media Stylesheet */
        @media print {
          @page {
            size: landscape;
            margin: 8mm;
          }

          body {
            background: #FFFFFF !important;
            color: #0B192C !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .no-print {
            display: none !important;
          }

          .print-only {
            display: block !important;
          }

          .print-container {
            box-shadow: none !important;
            border: 1px solid #CBD5E1 !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
          }

          .session-card {
            box-shadow: none !important;
            transform: none !important;
            break-inside: avoid;
          }
        }
      `}</style>

      {/* ====================================================================
          A. STICKY NAVIGATION HEADER
         ==================================================================== */}
      <header className="sticky top-0 z-40 glass-header border-b border-slate-200/80 transition-all no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
            {/* Branding & Title */}
            <div className="flex items-center gap-3.5">
              <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0B192C] via-[#102542] to-[#0D9488] text-white shadow-md shadow-slate-900/15 shrink-0">
                <CalendarIcon className="w-5 h-5 text-teal-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 border-2 border-white" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-[#0B192C]">
                    MBA CLASS TIMETABLE
                  </h1>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-700 border border-teal-200/80">
                    Academic Schedule
                  </span>
                </div>

                {/* Editable Academic Year / Semester Label */}
                <div className="flex items-center gap-2 mt-0.5">
                  {isEditingTerm ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={academicTerm}
                        onChange={(e) => setAcademicTerm(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === 'Enter' && setIsEditingTerm(false)
                        }
                        className="text-xs font-medium text-slate-700 bg-slate-100 border border-teal-400 rounded px-2 py-0.5 focus:outline-none"
                        autoFocus
                      />
                      <button
                        onClick={() => setIsEditingTerm(false)}
                        className="p-1 rounded bg-teal-600 text-white hover:bg-teal-700"
                        title="Save Term Label"
                      >
                        <CheckIcon className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsEditingTerm(true)}
                      className="group inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-teal-700 transition-colors cursor-pointer"
                      title="Click to customize Academic Year / Semester"
                    >
                      <GraduationCapIcon className="w-3.5 h-3.5 text-amber-600" />
                      <span>{academicTerm}</span>
                      <EditIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Utility Controls: Live Date, Print, Download PDF */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Current System Date Pill */}
              <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/90 border border-slate-200/80 text-xs font-medium text-slate-700">
                <ClockIcon className="w-3.5 h-3.5 text-teal-600" />
                <span>{formattedDate}</span>
                {DAYS.includes(todayDayName) && (
                  <span className="ml-1 px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold text-[10px]">
                    {SHORT_DAYS[todayDayName]}
                  </span>
                )}
              </div>

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm transition-all cursor-pointer"
                title="Print Weekly Timetable"
              >
                <PrinterIcon className="w-4 h-4 text-slate-600" />
                <span className="hidden sm:inline">Print</span>
              </button>

              <button
                onClick={handleDownloadPdf}
                disabled={isExportingPdf}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#0B192C] to-[#0D9488] hover:opacity-95 shadow-sm shadow-teal-900/15 transition-all cursor-pointer disabled:opacity-60"
                title="Download Timetable as PDF"
              >
                <DownloadIcon className="w-4 h-4 text-teal-200" />
                <span>{isExportingPdf ? 'Exporting...' : 'Download PDF'}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ====================================================================
          B. HERO SECTION
         ==================================================================== */}
      <section className="relative overflow-hidden hero-mesh text-white no-print">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        {/* Decorative Subtle Glow Orbs */}
        <div className="absolute -top-24 right-10 w-72 h-72 rounded-full bg-teal-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-12 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card-dark text-xs font-semibold text-teal-200 mb-3.5">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse-slow" />
                <span>Weekly Academic Schedule</span>
                <span className="text-white/30">•</span>
                <span className="text-amber-300">Mon – Sat</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
                Your Week,{' '}
                <span className="bg-gradient-to-r from-teal-300 via-teal-200 to-amber-200 bg-clip-text text-transparent">
                  Organized.
                </span>
              </h2>

              <p className="mt-2.5 text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Stay ahead of your classes, lectures and academic activities.
                Explore core modules, parallel specialization tracks, financial
                modeling workshops, and Saturday sessions.
              </p>
            </div>

            {/* Compact Hero Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-3 shrink-0">
              <div className="glass-card-dark rounded-2xl px-4 py-3">
                <div className="flex items-center justify-between text-teal-300 mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Active Day
                  </span>
                  <SunIcon className="w-4 h-4 text-amber-300" />
                </div>
                <p className="font-heading text-base sm:text-lg font-bold text-white">
                  {DAYS.includes(todayDayName) ? todayDayName : 'Sunday'}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {DAYS.includes(todayDayName)
                    ? 'Highlighted below'
                    : 'Classes resume Mon'}
                </p>
              </div>

              <div className="glass-card-dark rounded-2xl px-4 py-3">
                <div className="flex items-center justify-between text-teal-300 mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Weekly Slots
                  </span>
                  <BookOpenIcon className="w-4 h-4 text-teal-300" />
                </div>
                <p className="font-heading text-base sm:text-lg font-bold text-white">
                  {stats.totalLectureSlots} Sessions
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Mon – Fri Lectures
                </p>
              </div>

              <div className="glass-card-dark rounded-2xl px-4 py-3">
                <div className="flex items-center justify-between text-amber-300 mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Guest Series
                  </span>
                  <AwardIcon className="w-4 h-4 text-amber-300" />
                </div>
                <p className="font-heading text-base sm:text-lg font-bold text-white">
                  {stats.guestHours} Hours
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Sat Morning Blocks
                </p>
              </div>

              <div className="glass-card-dark rounded-2xl px-4 py-3">
                <div className="flex items-center justify-between text-teal-300 mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Project Work
                  </span>
                  <BriefcaseIcon className="w-4 h-4 text-emerald-300" />
                </div>
                <p className="font-heading text-base sm:text-lg font-bold text-white">
                  {stats.projectHours} Hours
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Sat 02:30 – 05:30 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          C. MAIN CONTENT & INTERACTIVE TIMETABLE WORKSPACE
         ==================================================================== */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Interactive Controls Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3.5 sm:p-4 space-y-3.5 no-print">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            {/* Day / Weekly View Switcher */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              <button
                onClick={() => setSelectedView('Weekly')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 transition-all cursor-pointer ${
                  selectedView === 'Weekly'
                    ? 'bg-[#0B192C] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <CalendarIcon className="w-3.5 h-3.5 text-teal-400" />
                <span>Weekly View</span>
              </button>

              <div className="h-5 w-px bg-slate-200 mx-1 shrink-0" />

              {DAYS.map((day) => {
                const isToday = day === todayDayName;
                const isSelected = selectedView === day;
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedView(day)}
                    className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-teal-600 text-white shadow-sm'
                        : isToday
                        ? 'bg-amber-50 text-amber-900 border border-amber-300/90 hover:bg-amber-100/70'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/70'
                    }`}
                  >
                    <span>{isMobile ? SHORT_DAYS[day] : day}</span>
                    {isToday && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-amber-500 text-white'
                        }`}
                      >
                        Today
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Real-Time Search Bar */}
            <div className="relative w-full lg:w-80 xl:w-96">
              <SearchIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search code (MBL659), faculty (VSS, PSP)..."
                className="w-full pl-10 pr-9 py-2 rounded-xl text-xs sm:text-sm bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
                  title="Clear search"
                >
                  <XIcon className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Session Type Filter Chips & Color Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-slate-100">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 mr-1 shrink-0">
                <FilterIcon className="w-3.5 h-3.5" />
                Filter:
              </span>
              {FILTER_TYPES.map((filter) => {
                const active = activeTypeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setActiveTypeFilter(filter.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0B192C] text-white'
                        : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveTypeFilter('all');
                  }}
                  className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors shrink-0 cursor-pointer"
                >
                  <XIcon className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>

            {/* Compact Color Coding Legend */}
            <div className="hidden xl:flex items-center gap-4 text-[11px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#0B192C]" />
                Core Lecture
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-teal-600" />
                Parallel / Elective
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" />
                Guest / Financial Modeling
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-600" />
                Project Work
              </span>
            </div>
          </div>
        </div>

        {/* ==================================================================
            TIMETABLE CONTAINER (Capturable for Print & PDF Export)
           ================================================================== */}
        <div
          ref={timetableRef}
          className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden print-container"
        >
          {/* Print-Only Formal University Header */}
          <div className="hidden print-only px-6 py-4 border-b border-slate-300 bg-slate-50">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-heading text-xl font-extrabold text-[#0B192C]">
                  MBA CLASS TIMETABLE — {academicTerm}
                </h1>
                <p className="text-xs text-slate-600 mt-0.5">
                  Weekly Academic Schedule (Monday – Saturday | 09:40 AM – 05:30
                  PM)
                </p>
              </div>
              <div className="text-right text-xs text-slate-500">
                Generated on {formattedDate}
              </div>
            </div>
          </div>

          {/* ----------------------------------------------------------------
              VIEW 1: SINGLE DAY FOCUSED VIEW (Selected Day or Mobile Default)
             ---------------------------------------------------------------- */}
          {selectedView !== 'Weekly' ? (
            <SingleDayScheduleView
              day={selectedView}
              isToday={selectedView === todayDayName}
              isSessionMatched={isSessionMatched}
              hasActiveFilters={hasActiveFilters}
              onSelectSession={(session, day, slotLabel) =>
                setSelectedSession({ ...session, day, slotLabel })
              }
              onSwitchToWeekly={() => setSelectedView('Weekly')}
            />
          ) : (
            /* --------------------------------------------------------------
               VIEW 2: FULL WEEKLY TIMETABLE GRID (Exact Merged Cell Matrix)
               -------------------------------------------------------------- */
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[1060px] table-fixed">
                <thead>
                  <tr className="bg-[#0B192C] text-white">
                    <th className="w-[155px] py-4 px-4 text-left border-r border-white/10">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
                        <ClockIcon className="w-3.5 h-3.5" />
                        <span>Time Slot</span>
                      </div>
                    </th>
                    {DAYS.map((day) => {
                      const isToday = day === todayDayName;
                      return (
                        <th
                          key={day}
                          className={`py-3.5 px-3 text-left border-r border-white/10 last:border-r-0 transition-colors ${
                            isToday
                              ? 'bg-gradient-to-b from-teal-900/90 to-[#102542] border-t-4 border-t-amber-400'
                              : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-heading text-sm font-bold tracking-tight">
                              {day}
                            </span>
                            {isToday && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-400 text-[#0B192C] shadow-sm">
                                Today
                              </span>
                            )}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200/80">
                  {TIME_SLOTS.map((slot) => {
                    // Horizontal Merged Recess Row (Spans all 6 Days)
                    if (slot.type === 'recess') {
                      return (
                        <tr key={slot.id} className="recess-strip">
                          <td className="py-2.5 px-4 border-r border-slate-200/90 bg-slate-100/90">
                            <div className="text-xs font-bold text-slate-700">
                              {slot.shortLabel}
                            </div>
                            <div className="text-[10px] font-medium text-slate-500">
                              {slot.duration}
                            </div>
                          </td>
                          <td colSpan={6} className="py-2.5 px-4 text-center">
                            <div className="inline-flex items-center justify-center gap-2 px-4 py-1 rounded-full bg-white/90 border border-slate-200/90 shadow-sm">
                              <CoffeeIcon className="w-3.5 h-3.5 text-amber-600" />
                              <span className="font-heading text-xs font-bold uppercase tracking-wider text-slate-700">
                                {slot.title}
                              </span>
                              <span className="text-xs text-slate-400">•</span>
                              <span className="text-xs font-medium text-slate-500">
                                {slot.label}
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    }

                    // Standard & Vertically Merged Class Rows
                    return (
                      <tr key={slot.id} className="group/row">
                        {/* Time Column */}
                        <td className="py-3 px-4 align-middle border-r border-slate-200/80 bg-slate-50/70">
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-700 mb-0.5">
                            <span>Period {slot.period}</span>
                          </div>
                          <div className="text-xs font-bold text-[#0B192C] leading-snug">
                            {slot.shortLabel}
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">
                            {slot.label.includes('AM') &&
                            slot.label.includes('PM')
                              ? 'Midday'
                              : slot.label.endsWith('AM')
                              ? 'Morning'
                              : 'Afternoon'}
                          </div>
                        </td>

                        {/* Day Cells */}
                        {DAYS.map((day) => {
                          const cell = SCHEDULE_MATRIX[slot.id]?.[day];

                          // Do NOT render a <td> for vertically merged continuation rows
                          if (cell?.merged) {
                            return null;
                          }

                          const isToday = day === todayDayName;
                          const matched = isSessionMatched(cell);

                          return (
                            <td
                              key={`${slot.id}-${day}`}
                              rowSpan={cell?.rowSpan || 1}
                              className={`p-2 align-stretch border-r border-slate-200/70 last:border-r-0 transition-colors ${
                                isToday ? 'bg-amber-50/35' : 'bg-white'
                              }`}
                            >
                              <TimetableCellCard
                                session={cell}
                                isToday={isToday}
                                isMatched={matched}
                                hasActiveFilters={hasActiveFilters}
                                onClick={() =>
                                  setSelectedSession({
                                    ...cell,
                                    day,
                                    slotLabel: cell.timeRange || slot.label,
                                  })
                                }
                              />
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ==================================================================
            D. ADDITIONAL COMPACT DASHBOARD SECTIONS BELOW TIMETABLE
           ================================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 no-print">
          {/* 1. Weekly Academic Overview + Reminders (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Weekly Overview Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#0B192C] text-teal-300 flex items-center justify-center">
                    <TrendingUpIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#0B192C]">
                      Weekly Academic Overview
                    </h3>
                    <p className="text-xs text-slate-500">
                      Structured workload distribution
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="text-xs font-medium text-slate-500">
                    Total Lecture Slots
                  </div>
                  <div className="font-heading text-2xl font-extrabold text-[#0B192C] mt-1">
                    {stats.totalLectureSlots}
                  </div>
                  <div className="text-[11px] text-teal-700 font-medium mt-0.5">
                    {stats.regularCount} Core • {stats.splitCount} Parallel •{' '}
                    {stats.modelingCount} Lab
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200/70">
                  <div className="text-xs font-medium text-teal-800">
                    Parallel Tracks
                  </div>
                  <div className="font-heading text-2xl font-extrabold text-teal-900 mt-1">
                    {stats.splitCount}
                  </div>
                  <div className="text-[11px] text-teal-700 font-medium mt-0.5">
                    Dual-batch elective slots
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80">
                  <div className="text-xs font-medium text-amber-900">
                    Guest Lectures
                  </div>
                  <div className="font-heading text-2xl font-extrabold text-amber-800 mt-1">
                    {stats.guestHours} Hrs
                  </div>
                  <div className="text-[11px] text-amber-700 font-medium mt-0.5">
                    Saturday 09:40 AM – 01:50 PM
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80">
                  <div className="text-xs font-medium text-indigo-900">
                    Project Work
                  </div>
                  <div className="font-heading text-2xl font-extrabold text-indigo-900 mt-1">
                    {stats.projectHours} Hrs
                  </div>
                  <div className="text-[11px] text-indigo-700 font-medium mt-0.5">
                    Saturday 02:30 PM – 05:30 PM
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Reminders & Guidelines */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5">
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <BellIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#0B192C]">
                    Academic Schedule Notes
                  </h3>
                  <p className="text-xs text-slate-500">
                    Key timings & weekly advisories
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50/90 border border-slate-100">
                  <CoffeeIcon className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-800">
                      Daily Recess Windows:
                    </strong>{' '}
                    Short Recess runs{' '}
                    <span className="font-semibold text-slate-800">
                      11:40 – 11:50 AM
                    </span>{' '}
                    and Long Recess runs{' '}
                    <span className="font-semibold text-slate-800">
                      01:50 – 02:30 PM
                    </span>{' '}
                    across all six days.
                  </span>
                </li>

                <li className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50/90 border border-slate-100">
                  <SparklesIcon className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-800">
                      Financial Modeling / VSS:
                    </strong>{' '}
                    Scheduled on{' '}
                    <span className="font-semibold text-slate-800">
                      Thursday & Friday
                    </span>{' '}
                    during the 04:30 – 05:30 PM slot.
                  </span>
                </li>

                <li className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50/90 border border-slate-100">
                  <AwardIcon className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-800">
                      Saturday Immersion:
                    </strong>{' '}
                    Two consecutive 2-hour Guest Lecture blocks (09:40 AM –
                    01:50 PM) followed by a 3-hour Project Work block (02:30 –
                    05:30 PM).
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 2. Interactive Faculty & Subject Directory Legend (Right 7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 border border-teal-200/80 flex items-center justify-center">
                    <UsersIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#0B192C]">
                      Faculty Abbreviations & Course Codes
                    </h3>
                    <p className="text-xs text-slate-500">
                      Click any faculty code or subject badge to highlight
                      sessions in the timetable
                    </p>
                  </div>
                </div>

                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800 underline cursor-pointer"
                  >
                    Clear active highlight ({searchQuery})
                  </button>
                )}
              </div>

              {/* Faculty Grid */}
              <div className="mb-5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Faculty Abbreviations ({FACULTY_DIRECTORY.length})
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                  {FACULTY_DIRECTORY.map((fac) => {
                    const isSelected = searchQuery.toUpperCase() === fac.code;
                    return (
                      <button
                        key={fac.code}
                        onClick={() =>
                          applyQuickFilter(isSelected ? '' : fac.code)
                        }
                        className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-sm'
                            : 'bg-slate-50/80 hover:bg-teal-50/60 border-slate-200/80 hover:border-teal-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-heading text-xs font-extrabold ${
                              isSelected ? 'text-teal-300' : 'text-[#0B192C]'
                            }`}
                          >
                            {fac.code}
                          </span>
                          <ChevronRightIcon
                            className={`w-3 h-3 ${
                              isSelected ? 'text-teal-300' : 'text-slate-400'
                            }`}
                          />
                        </div>
                        <div
                          className={`text-[10px] mt-1 truncate ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {fac.subjects.join(', ')}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Subject Codes Directory */}
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Subject Codes & Modules ({SUBJECT_CATALOG.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUBJECT_CATALOG.map((subj) => {
                    const isSelected =
                      searchQuery.toLowerCase() === subj.code.toLowerCase();
                    return (
                      <button
                        key={subj.code}
                        onClick={() =>
                          applyQuickFilter(isSelected ? '' : subj.code)
                        }
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90'
                        }`}
                      >
                        <span>{subj.code}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {subj.faculty.join(' / ')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>MBA Academic Portal • Schedule Reference Verified</span>
              <span>Click any timetable block for full session breakdown</span>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          E. SESSION DETAILS MODAL
         ==================================================================== */}
      {selectedSession && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm no-print"
          onClick={() => setSelectedSession(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Header Banner */}
            <div className="hero-mesh px-6 py-5 text-white relative">
              <button
                onClick={() => setSelectedSession(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <XIcon className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-teal-200 text-[11px] font-semibold uppercase tracking-wider mb-2">
                {selectedSession.type === 'split'
                  ? 'Parallel / Elective Session'
                  : selectedSession.type === 'guest'
                  ? 'Merged Guest Lecture'
                  : selectedSession.type === 'project'
                  ? 'Merged Project Block'
                  : selectedSession.type === 'modeling'
                  ? 'Applied Workshop'
                  : selectedSession.type === 'free'
                  ? 'Unscheduled Slot'
                  : 'Core MBA Lecture'}
              </div>

              <h3 className="font-heading text-xl font-extrabold text-white pr-8">
                {selectedSession.displayTitle}
              </h3>
              <p className="text-xs text-slate-300 mt-1 flex items-center gap-2">
                <span>{selectedSession.day}</span>
                <span>•</span>
                <span>{selectedSession.slotLabel}</span>
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {selectedSession.type === 'split' && selectedSession.sessions ? (
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Parallel Track Breakdown
                  </div>
                  {selectedSession.sessions.map((sub, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200/80"
                    >
                      <div>
                        <div className="text-[11px] font-semibold text-teal-700">
                          Track {idx + 1}
                        </div>
                        <div className="font-heading text-base font-extrabold text-[#0B192C]">
                          {sub.code}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-slate-500">
                          Faculty
                        </div>
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-[#0B192C] text-white text-xs font-bold">
                          {sub.faculty}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="text-[11px] font-medium text-slate-500">
                      Subject / Activity
                    </div>
                    <div className="font-heading text-sm font-bold text-[#0B192C] mt-0.5">
                      {selectedSession.code}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="text-[11px] font-medium text-slate-500">
                      Faculty / Lead
                    </div>
                    <div className="font-heading text-sm font-bold text-teal-700 mt-0.5">
                      {selectedSession.faculty?.length
                        ? selectedSession.faculty.join(', ')
                        : 'Self-Paced'}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="text-[11px] font-medium text-slate-500">
                    Day & Timing
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">
                    {selectedSession.day}, {selectedSession.slotLabel}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="text-[11px] font-medium text-slate-500">
                    Duration
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">
                    {selectedSession.duration || '1 Hour'}
                  </div>
                </div>
              </div>

              {/* Quick Filter Actions */}
              {selectedSession.faculty?.length > 0 &&
                selectedSession.type !== 'free' && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="text-[11px] font-semibold text-slate-400 mb-2">
                      Quick Schedule Highlight
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedSession.faculty.map((fac) => (
                        <button
                          key={fac}
                          onClick={() => applyQuickFilter(fac)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200 transition-colors cursor-pointer"
                        >
                          <SearchIcon className="w-3 h-3" />
                          <span>All {fac} Classes</span>
                        </button>
                      ))}
                      {selectedSession.type === 'regular' && (
                        <button
                          onClick={() => applyQuickFilter(selectedSession.code)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
                        >
                          <BookOpenIcon className="w-3 h-3" />
                          <span>All {selectedSession.code} Slots</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          F. TOAST FEEDBACK NOTIFICATION
         ==================================================================== */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#0B192C] text-white text-xs sm:text-sm font-medium shadow-xl border border-white/10 no-print">
          <CheckCircleIcon className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// REUSABLE SUB-COMPONENTS
// ============================================================================

/**
 * Individual Cell Card rendered inside the Weekly Timetable Grid.
 * Visually differentiates regular lectures, parallel split tracks, guest lectures,
 * project work, financial modeling, and free periods.
 */
function TimetableCellCard({
  session,
  isToday,
  isMatched,
  hasActiveFilters,
  onClick,
}) {
  if (!session) return null;

  const dimClass =
    hasActiveFilters && !isMatched
      ? 'opacity-25 grayscale scale-[0.98]'
      : hasActiveFilters && isMatched
      ? 'ring-2 ring-teal-500 shadow-md'
      : '';

  // 1. Free Period
  if (session.type === 'free') {
    return (
      <button
        onClick={onClick}
        className={`session-card w-full h-full min-h-[76px] rounded-xl border border-dashed border-slate-300/90 bg-slate-50/70 hover:bg-slate-100/80 px-3 py-2.5 flex flex-col items-center justify-center text-center cursor-pointer ${dimClass}`}
      >
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
          <SparklesIcon className="w-3 h-3 text-slate-400" />
          <span>Free</span>
        </span>
        <span className="text-[10px] text-slate-400 mt-0.5">Self Study</span>
      </button>
    );
  }

  // 2. Merged Saturday Guest Lecture (2-hour block)
  if (session.type === 'guest') {
    return (
      <button
        onClick={onClick}
        className={`session-card w-full h-full min-h-[164px] rounded-2xl bg-gradient-to-br from-amber-50 via-amber-100/80 to-orange-50 border border-amber-300/90 hover:border-amber-400 p-3.5 flex flex-col justify-between text-left relative overflow-hidden cursor-pointer ${dimClass}`}
      >
        <div className="flex items-center justify-between gap-1">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider">
            <AwardIcon className="w-3 h-3" />
            <span>Merged • 2 Hrs</span>
          </span>
        </div>

        <div className="my-2">
          <div className="font-heading text-sm font-extrabold text-amber-950 leading-snug">
            Guest Lecture
          </div>
          <div className="text-[11px] font-semibold text-amber-800/90 mt-1">
            {session.displaySub}
          </div>
        </div>

        <div className="text-[10px] font-medium text-amber-700 flex items-center gap-1">
          <InfoIcon className="w-3 h-3" />
          <span>Industry Session</span>
        </div>
      </button>
    );
  }

  // 3. Merged Saturday Project Work (3-hour block)
  if (session.type === 'project') {
    return (
      <button
        onClick={onClick}
        className={`session-card w-full h-full min-h-[248px] rounded-2xl bg-gradient-to-br from-[#0B192C] via-[#102542] to-[#0D9488] text-white border border-teal-700/60 p-4 flex flex-col justify-between text-left relative overflow-hidden cursor-pointer ${dimClass}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-400/20 text-teal-200 border border-teal-400/30 text-[10px] font-bold uppercase tracking-wider">
            <BriefcaseIcon className="w-3 h-3" />
            <span>Merged • 3 Hrs</span>
          </span>
        </div>

        <div className="my-3">
          <div className="font-heading text-base font-extrabold text-white leading-snug">
            Project Work
          </div>
          <div className="text-xs font-medium text-teal-200 mt-1">
            {session.displaySub}
          </div>
        </div>

        <div className="text-[10px] text-slate-300 border-t border-white/10 pt-2">
          Capstone & Group Research
        </div>
      </button>
    );
  }

  // 4. Financial Modeling / VSS (Thursday & Friday 04:30 - 05:30 PM)
  if (session.type === 'modeling') {
    return (
      <button
        onClick={onClick}
        className={`session-card w-full h-full min-h-[76px] rounded-xl bg-gradient-to-br from-amber-50 to-yellow-50/90 border border-amber-300/80 hover:border-amber-400 px-3 py-2.5 flex flex-col justify-between text-left cursor-pointer ${dimClass}`}
      >
        <div className="flex items-start justify-between gap-1">
          <span className="font-heading text-xs font-extrabold text-amber-950 leading-tight">
            Financial Modeling
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-amber-600/15 text-amber-900 text-[11px] font-bold">
            VSS
          </span>
          <span className="text-[10px] font-medium text-amber-700">Lab</span>
        </div>
      </button>
    );
  }

  // 5. Parallel / Split Elective Session (e.g., MBL617 (HSD) / MBL612 (VSS))
  if (session.type === 'split' && session.sessions) {
    return (
      <button
        onClick={onClick}
        className={`session-card w-full h-full min-h-[76px] rounded-xl bg-teal-50/55 hover:bg-teal-50 border border-teal-200/90 hover:border-teal-400 p-2 flex flex-col justify-between text-left cursor-pointer ${dimClass}`}
      >
        <div className="space-y-1 w-full">
          {session.sessions.map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-between gap-1.5 px-2 py-1 rounded-lg ${
                index === 0
                  ? 'bg-white border border-teal-200/80'
                  : 'bg-teal-900/[0.04] border border-teal-200/60'
              }`}
            >
              <span className="font-heading text-[11px] font-extrabold text-[#0B192C] tracking-tight">
                {item.code}
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-700 text-white">
                {item.faculty}
              </span>
            </div>
          ))}
        </div>
      </button>
    );
  }

  // 6. Standard Core Lecture Card
  return (
    <button
      onClick={onClick}
      className={`session-card w-full h-full min-h-[76px] rounded-xl border px-3 py-2.5 flex flex-col justify-between text-left cursor-pointer ${
        isToday
          ? 'bg-white border-amber-300/90 hover:border-teal-500 shadow-sm'
          : 'bg-white border-slate-200/90 hover:border-[#0B192C]/40'
      } ${dimClass}`}
    >
      <div className="flex items-start justify-between gap-1.5">
        <span className="font-heading text-[13px] font-extrabold text-[#0B192C] tracking-tight">
          {session.code}
        </span>
        <span className="w-2 h-2 rounded-full bg-[#0B192C]/80 mt-1 shrink-0" />
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-bold">
          {session.displaySub}
        </span>
        <span className="text-[10px] font-medium text-slate-400">Lecture</span>
      </div>
    </button>
  );
}

/**
 * Dedicated Responsive Single-Day View (used on mobile by default or when a specific day tab is chosen).
 * Cleanly displays chronological sessions including recesses and merged Saturday blocks without duplication.
 */
function SingleDayScheduleView({
  day,
  isToday,
  isSessionMatched,
  hasActiveFilters,
  onSelectSession,
  onSwitchToWeekly,
}) {
  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* Day Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center font-heading font-extrabold text-sm ${
              isToday
                ? 'bg-amber-400 text-[#0B192C]'
                : 'bg-[#0B192C] text-teal-300'
            }`}
          >
            {SHORT_DAYS[day]}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#0B192C]">
                {day} Schedule
              </h3>
              {isToday && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                  Today
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              {day === 'Saturday'
                ? 'Merged Guest Lectures & Project Work Block'
                : '09:40 AM – 05:30 PM Academic Day'}
            </p>
          </div>
        </div>

        <button
          onClick={onSwitchToWeekly}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200/80 text-slate-700 transition-colors cursor-pointer"
        >
          <LayersIcon className="w-3.5 h-3.5 text-teal-600" />
          <span>Full Weekly Grid</span>
        </button>
      </div>

      {/* Chronological Timeline Cards */}
      <div className="space-y-3">
        {TIME_SLOTS.map((slot) => {
          // Recess Banner
          if (slot.type === 'recess') {
            return (
              <div
                key={slot.id}
                className="recess-strip rounded-2xl border border-slate-200/90 px-4 py-3 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  <CoffeeIcon className="w-4 h-4 text-amber-600" />
                  <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-700">
                    {slot.title}
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  {slot.label} ({slot.duration})
                </span>
              </div>
            );
          }

          const session = SCHEDULE_MATRIX[slot.id]?.[day];
          // Skip continuation rows of merged Saturday blocks
          if (!session || session.merged) return null;

          const matched = isSessionMatched(session);
          const dimClass =
            hasActiveFilters && !matched
              ? 'opacity-30 grayscale'
              : hasActiveFilters && matched
              ? 'ring-2 ring-teal-500'
              : '';

          return (
            <div
              key={session.id}
              onClick={() =>
                onSelectSession(session, day, session.timeRange || slot.label)
              }
              className={`session-card rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer ${
                session.type === 'project'
                  ? 'bg-gradient-to-r from-[#0B192C] to-[#102542] text-white border-teal-800'
                  : session.type === 'guest' || session.type === 'modeling'
                  ? 'bg-amber-50/80 border-amber-300/90'
                  : session.type === 'split'
                  ? 'bg-teal-50/50 border-teal-200'
                  : session.type === 'free'
                  ? 'bg-slate-50 border-dashed border-slate-300'
                  : 'bg-white border-slate-200/90'
              } ${dimClass}`}
            >
              {/* Timing Badge */}
              <div className="flex items-center gap-3 sm:w-52 shrink-0">
                <div
                  className={`p-2 rounded-xl ${
                    session.type === 'project'
                      ? 'bg-white/10 text-teal-300'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <ClockIcon className="w-4 h-4" />
                </div>
                <div>
                  <div
                    className={`text-xs font-bold ${
                      session.type === 'project'
                        ? 'text-white'
                        : 'text-[#0B192C]'
                    }`}
                  >
                    {session.timeRange || slot.label}
                  </div>
                  <div
                    className={`text-[11px] ${
                      session.type === 'project'
                        ? 'text-teal-200'
                        : 'text-slate-500'
                    }`}
                  >
                    {session.duration || '1 Hour'}
                  </div>
                </div>
              </div>

              {/* Session Title & Faculty */}
              <div className="flex-1">
                {session.type === 'split' && session.sessions ? (
                  <div className="flex flex-wrap gap-2">
                    {session.sessions.map((sub, i) => (
                      <div
                        key={i}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-teal-200 shadow-sm"
                      >
                        <span className="font-heading text-xs font-extrabold text-[#0B192C]">
                          {sub.code}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-bold">
                          {sub.faculty}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div
                        className={`font-heading text-base font-extrabold ${
                          session.type === 'project'
                            ? 'text-white'
                            : session.type === 'free'
                            ? 'text-slate-500'
                            : 'text-[#0B192C]'
                        }`}
                      >
                        {session.displayTitle}
                      </div>
                      {session.displaySub && (
                        <div
                          className={`text-xs font-medium mt-0.5 ${
                            session.type === 'project'
                              ? 'text-teal-200'
                              : 'text-slate-500'
                          }`}
                        >
                          {session.type === 'regular' ||
                          session.type === 'modeling'
                            ? `Faculty: ${session.displaySub}`
                            : session.displaySub}
                        </div>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        session.type === 'project'
                          ? 'text-teal-300'
                          : 'text-teal-700'
                      }`}
                    >
                      <span>Details</span>
                      <ChevronRightIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
