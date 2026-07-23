import type { RawRecord } from '../types';

export const MESSY_JIRA_DATA: RawRecord[] = [
  {
    id: 'TICK-301',
    issue_title: '[URGENT] Fix Auth Token Leak in API Gateway',
    system_assignee: 'Unassigned',
    custom_assignee: 'Alex Rivera',
    official_priority: 'Low',
    status: 'In Progress',
    component: 'Security',
    labels: 'critical, P0, security-alert'
  },
  {
    id: 'TICK-302',
    issue_title: '[CRITICAL] Database Master Deadlock under heavy load',
    system_assignee: null,
    custom_assignee: 'Alex R.',
    official_priority: 'Medium',
    status: 'In Progress',
    component: 'Infrastructure',
    labels: 'P0, blocker'
  },
  {
    id: 'TICK-303',
    issue_title: 'Update Footer Copyright Date to 2026',
    system_assignee: 'Alex Rivera',
    custom_assignee: 'Alex',
    official_priority: 'Low',
    status: 'Open',
    component: 'Frontend',
    labels: 'cosmetic'
  },
  {
    id: 'TICK-304',
    issue_title: '[URGENT] Stripe Webhook Payment Failures',
    system_assignee: null,
    custom_assignee: 'Alex Rivera',
    official_priority: 'Low',
    status: 'In Review',
    component: 'Billing',
    labels: 'finance-emergency'
  },
  {
    id: 'TICK-305',
    issue_title: '[STALE] Refactor Legacy User Settings Page',
    system_assignee: null,
    custom_assignee: 'Alex Rivera',
    official_priority: 'High',
    status: 'Open',
    component: 'Frontend',
    labels: 'tech-debt, dead-ticket'
  },
  {
    id: 'TICK-306',
    issue_title: 'Implement Dark Mode Color Palette',
    system_assignee: 'Sarah Chen',
    custom_assignee: 'Sarah',
    official_priority: 'Medium',
    status: 'In Progress',
    component: 'Design System',
    labels: 'ui-enhancement'
  },
  {
    id: 'TICK-307',
    issue_title: '[URGENT] Payment Gateway SSL Expiration',
    system_assignee: null,
    custom_assignee: 'Sarah C.',
    official_priority: 'Low',
    status: 'In Progress',
    component: 'DevOps',
    labels: 'P0, prod-down'
  }
];
