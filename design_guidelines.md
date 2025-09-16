# SplitEase Design Guidelines

## Design Approach
**Reference-Based Approach**: Inspired by Venmo's clean, minimal aesthetic with subtle modern touches for financial trust and ease of use.

## Core Design Principles
- **Minimal and Clean**: Prioritize clarity and simplicity in all interactions
- **Trust-Building**: Use consistent, professional styling for financial confidence
- **Mobile-First**: Every element optimized for thumb navigation and small screens

## Color Palette

### Light Mode
- **Primary**: 200 85% 35% (Deep teal-blue for trust and stability)
- **Secondary**: 200 20% 95% (Light blue-gray backgrounds)
- **Accent**: 150 60% 45% (Subtle green for positive balances/actions)
- **Warning**: 25 90% 55% (Orange for debts/negative balances)
- **Background**: 0 0% 98% (Warm white)
- **Text Primary**: 200 15% 15% (Dark blue-gray)

### Dark Mode
- **Primary**: 200 75% 55% (Lighter teal-blue)
- **Secondary**: 200 25% 15% (Dark blue-gray backgrounds)
- **Accent**: 150 50% 55% (Muted green)
- **Warning**: 25 80% 60% (Softer orange)
- **Background**: 200 15% 8% (Deep blue-black)
- **Text Primary**: 200 10% 90% (Light blue-gray)

## Typography
- **Primary Font**: Inter (clean, readable at small sizes)
- **Headings**: 600 weight, sizes from text-lg to text-2xl
- **Body**: 400 weight, text-sm to text-base
- **Numbers/Currency**: 500 weight for emphasis on amounts

## Layout System
**Tailwind Spacing**: Use 2, 4, 6, and 8 units consistently
- **Containers**: p-4, gap-4 for most layouts
- **Component Spacing**: m-2, p-2 for tight spacing
- **Section Breaks**: my-6, py-8 for visual separation

## Component Library

### Navigation
- **Bottom Tab Bar**: Fixed navigation with 5 tabs (Groups, Expenses, Balances, Chat, Settings)
- **Tab Icons**: Heroicons with text labels
- **Active State**: Primary color with subtle background tint

### Core Components
- **Expense Cards**: Clean white/dark cards with rounded corners, showing amount, description, and participants
- **Balance Summary**: Prominent display of who owes whom with color-coded amounts
- **Group Headers**: Avatar circles for members with group name and member count
- **Action Buttons**: Primary buttons for main actions (Add Expense, Settle Up)
- **Form Inputs**: Minimal borders, focused states with primary color

### Chat Interface
- **Message Bubbles**: Distinct styling for own vs. others' messages
- **Timestamps**: Subtle, grouped by conversation flow
- **System Messages**: Different styling for expense-related notifications

### Data Display
- **Currency Display**: Consistent formatting with clear positive/negative indicators
- **Member Lists**: Avatar + name layout with role indicators
- **Transaction History**: Chronological list with clear visual hierarchy

## Mobile Interactions
- **Tap Targets**: Minimum 44px for all interactive elements
- **Swipe Actions**: Quick actions on expense cards (edit, delete)
- **Pull-to-Refresh**: Standard iOS/Android refresh patterns
- **Loading States**: Subtle spinners and skeleton screens

## Animations
- **Minimal Motion**: Gentle transitions for tab switches and modal presentations
- **Focus Animations**: Subtle scale/color changes for button interactions
- **No Decorative Animations**: Keep all motion purposeful and fast

## Key Screens Layout
- **Groups List**: Card-based layout with recent activity preview
- **Add Expense**: Step-by-step form with clear progress indication
- **Balance View**: Clear debt visualization with settlement CTAs
- **Chat**: Standard messaging interface integrated with expense context
- **Settings**: Simple list-based layout with clear sections