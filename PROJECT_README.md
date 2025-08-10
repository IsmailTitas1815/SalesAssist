# React CRM System

A modern web-based Customer Relationship Management (CRM) system built with React, TypeScript, Express.js, and PostgreSQL. This application was converted from a desktop Tkinter application to provide a responsive, multi-user web interface.

## Features

### Core Functionality
- **Customer Management**: Add, edit, view, and search customers with detailed contact information
- **Lead Tracking**: Manage sales opportunities with pipeline visualization and status tracking
- **Activity Logging**: Record calls, emails, meetings, tasks, and notes for customers and leads
- **Dashboard**: Real-time metrics showing customer count, active leads, closed deals, and revenue
- **Reports & Analytics**: Export data to CSV format with filtering options
- **User Authentication**: Secure login system with role-based access

### Technical Features
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **Real-time Updates**: Instant UI updates with optimistic mutations
- **Data Validation**: Comprehensive form validation using Zod schemas
- **Search & Filtering**: Advanced search capabilities across all data types

## Technology Stack

### Frontend
- **React 18** with TypeScript for component-based UI development
- **Vite** for fast development and optimized production builds
- **Wouter** for lightweight client-side routing
- **TanStack React Query** for server state management and caching
- **React Hook Form** with Zod validation for type-safe forms
- **shadcn/ui** components built on Radix UI primitives
- **Tailwind CSS** for utility-first styling
- **Lucide React** for consistent iconography

### Backend
- **Express.js** with TypeScript for RESTful API development
- **Drizzle ORM** for type-safe database operations
- **PostgreSQL** database (with in-memory fallback for development)
- **Zod** for runtime type validation and schema definition

### Development Tools
- **ESBuild** for fast server-side bundling
- **TypeScript** for static type checking
- **Drizzle Kit** for database schema management
- **Replit** integration for seamless development and deployment

## Quick Start

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (optional - uses in-memory storage by default)

### Installation

1. **Clone or download the project files**
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   - Open your browser to `http://localhost:5000`
   - Login with default credentials: `admin` / `admin123`

### Default Credentials
- **Username**: admin
- **Password**: admin123

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions and configurations
│   │   ├── pages/         # Page components (Dashboard, Customers, etc.)
│   │   ├── App.tsx        # Main application component
│   │   └── main.tsx       # Application entry point
│   └── index.html         # HTML template
├── server/                # Backend Express application
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API route definitions
│   ├── storage.ts        # Data storage interface and implementation
│   └── vite.ts           # Vite development server integration
├── shared/                # Shared types and schemas
│   └── schema.ts         # Database schema and type definitions
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── vite.config.ts        # Vite build configuration
```

## Key Features in Detail

### Dashboard
- Real-time metrics display
- Recent activity timeline
- Quick action buttons for common tasks
- Responsive card-based layout

### Customer Management
- Comprehensive customer profiles with contact details
- Search and filter capabilities
- Status tracking (Active, Inactive, Pending)
- Bulk operations and data export

### Lead Pipeline
- Visual pipeline with drag-and-drop capabilities
- Lead status tracking (New, Qualified, Proposal, Closed Won/Lost)
- Value and priority assignment
- Expected close date tracking

### Activity Tracking
- Log various interaction types (calls, emails, meetings, tasks)
- Link activities to customers or leads
- Activity timeline and history
- Performance metrics by activity type

### Reports & Analytics
- Export data to CSV format
- Filter by date range and data type
- Customer and sales performance reports
- Activity summary reports

## API Endpoints

### Authentication
- `POST /api/auth/login` - User authentication

### Customers
- `GET /api/customers` - List all customers (with optional search)
- `GET /api/customers/:id` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Leads
- `GET /api/leads` - List all leads
- `POST /api/leads` - Create new lead
- `PUT /api/leads/:id` - Update lead

### Interactions
- `GET /api/interactions` - List interactions (with optional filtering)
- `POST /api/interactions` - Create new interaction

### Analytics
- `GET /api/metrics` - Get dashboard metrics
- `GET /api/export/csv` - Export data as CSV

## Database Schema

### Users
- Authentication and user profile management
- Role-based access control (admin, manager, user)

### Customers
- Core customer information and contact details
- Status tracking and notes
- Relationship linking to leads and interactions

### Leads
- Sales opportunity management
- Value, priority, and status tracking
- Expected close date and description
- Optional linking to existing customers

### Interactions
- Activity logging for customer and lead touchpoints
- Type categorization (call, email, meeting, task, note)
- Timestamp tracking and detailed descriptions

## Customization

### Adding New Features
1. Define new database schema in `shared/schema.ts`
2. Update storage interface in `server/storage.ts`
3. Add API routes in `server/routes.ts`
4. Create frontend components and pages
5. Update navigation and routing in `client/src/App.tsx`

### Styling Changes
- Modify Tailwind configuration in `tailwind.config.ts`
- Update CSS variables in `client/src/index.css`
- Customize component styles using Tailwind classes

### Database Integration
- Replace in-memory storage with PostgreSQL in `server/storage.ts`
- Configure database connection in environment variables
- Run migrations using Drizzle Kit

## Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
- `NODE_ENV` - Set to 'production' for production builds
- `DATABASE_URL` - PostgreSQL connection string (if using external database)
- `PORT` - Server port (defaults to 5000)

### Replit Deployment
This project is optimized for Replit deployment with:
- Automatic dependency management
- Hot reload development server
- Built-in database integration
- One-click deployment to Replit domains

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For questions or issues:
1. Check the troubleshooting section below
2. Review the API documentation
3. Check the project's issue tracker

## Troubleshooting

### Common Issues

**Login fails with correct credentials**
- Check that the server is running on the correct port
- Verify network connectivity
- Check browser console for error messages

**Data not persisting**
- By default, the application uses in-memory storage
- For persistent data, configure a PostgreSQL database

**Build errors**
- Ensure all dependencies are installed: `npm install`
- Check for TypeScript errors: `npm run type-check`
- Clear node_modules and reinstall if needed

**Performance issues**
- Enable production mode: `NODE_ENV=production`
- Check for memory leaks in browser dev tools
- Optimize large datasets with pagination

## Roadmap

### Planned Features
- Email integration for automated communications
- Advanced reporting with charts and graphs
- File attachments for customers and leads
- Team collaboration features
- Mobile app companion
- Advanced pipeline management
- Integration with third-party services (Slack, Salesforce, etc.)

---

**Created**: 2025
**Last Updated**: January 2025
**Version**: 1.0.0