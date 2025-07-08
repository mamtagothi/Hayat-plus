# HayatPlus Admin Dashboard Structure

## Project Overview
This document outlines the complete structure for a healthcare administration system with Super Admin and Sub Admin (Doctors & Staff) roles using React (Vite), TailwindCSS, and Redux Toolkit, following the MVVM architectural pattern.

## Technology Stack
- **Frontend**: React with Vite, TailwindCSS
- **State Management**: Redux Toolkit
- **Backend Communication**: REST API with Django
- **Architecture**: MVVM (Model-View-ViewModel)

## Complete Folder Structure

```
/src
├── api/                      # API service layer (Model)
│   ├── index.js              # API configuration (base URL, headers)
│   ├── authApi.js            # Authentication API calls
│   ├── doctorApi.js          # Doctor management API calls
│   ├── staffApi.js           # Staff management API calls
│   ├── patientApi.js         # Patient data API calls
│   ├── appointmentApi.js     # Appointment management API calls
│   ├── notificationApi.js    # System notifications API calls
│   └── reportApi.js          # Reports and billing API calls
│
├── app/                      # Application core (ViewModel)
│   ├── store.js              # Redux store configuration
│   └── rootReducer.js        # Root reducer combining all slices
│
├── assets/                   # Static assets
│   ├── images/               # Image assets
│   ├── icons/                # Icon assets
│   └── styles/               # Global styles
│
├── components/               # Reusable UI components (View)
│   ├── common/
│   │   ├── Button.jsx        # Custom button component
│   │   ├── Card.jsx          # Card container component
│   │   ├── Input.jsx         # Form input component
│   │   ├── Modal.jsx         # Modal dialog component
│   │   ├── Table.jsx         # Table component
│   │   ├── Pagination.jsx    # Pagination control
│   │   ├── Loader.jsx        # Loading indicator
│   │   ├── Breadcrumb.jsx    # Breadcrumb navigation
│   │   └── Toast.jsx         # Toast notification
│   │
│   ├── forms/
│   │   ├── DoctorForm.jsx    # Doctor add/edit form
│   │   ├── StaffForm.jsx     # Staff add/edit form
│   │   ├── PatientForm.jsx   # Patient add/edit form
│   │   └── AppointmentForm.jsx # Appointment form
│   │
│   ├── charts/
│   │   ├── BarChart.jsx      # Bar chart component
│   │   ├── LineChart.jsx     # Line chart component
│   │   └── PieChart.jsx      # Pie chart component
│   │
│   └── calendar/
│       ├── Calendar.jsx      # Calendar component
│       └── ScheduleItem.jsx  # Schedule item component
│
├── features/                 # Feature modules (ViewModel + View)
│   ├── auth/
│   │   ├── authSlice.js      # Auth state management
│   │   ├── LoginPage.jsx     # Login page
│   │   ├── ForgotPassword.jsx # Password recovery
│   │   └── ProfilePage.jsx   # User profile page
│   │
│   ├── superadmin/
│   │   ├── dashboard/
│   │   │   ├── dashboardSlice.js # Dashboard state
│   │   │   └── SuperAdminDashboard.jsx # Dashboard view
│   │   │
│   │   ├── doctors/
│   │   │   ├── doctorsSlice.js # Doctors state
│   │   │   ├── ManageDoctors.jsx # Doctors list/management
│   │   │   └── DoctorDetail.jsx # Doctor details
│   │   │
│   │   ├── staff/
│   │   │   ├── staffSlice.js  # Staff state
│   │   │   ├── ManageStaff.jsx # Staff list/management
│   │   │   └── StaffDetail.jsx # Staff details
│   │   │
│   │   ├── scheduler/
│   │   │   ├── schedulerSlice.js # Scheduler state
│   │   │   └── Scheduler.jsx # Master scheduler
│   │   │
│   │   ├── billing/
│   │   │   ├── billingSlice.js # Billing state
│   │   │   └── BillingReports.jsx # Billing reports
│   │   │
│   │   └── records/
│   │       ├── recordsSlice.js # Records state
│   │       └── MedicalRecords.jsx # Medical records access
│   │
│   ├── subadmin/
│   │   ├── dashboard/
│   │   │   ├── subDashboardSlice.js # Sub-admin dashboard state
│   │   │   └── SubAdminDashboard.jsx # Dashboard view
│   │   │
│   │   ├── schedule/
│   │   │   ├── scheduleSlice.js # Schedule state
│   │   │   └── ScheduleView.jsx # Schedule view
│   │   │
│   │   ├── patients/
│   │   │   ├── patientsSlice.js # Patients state
│   │   │   ├── PatientList.jsx # Patients list
│   │   │   ├── PatientDetail.jsx # Patient details
│   │   │   └── PatientNotes.jsx # Patient notes editor
│   │   │
│   │   ├── appointments/
│   │   │   ├── appointmentsSlice.js # Appointments state
│   │   │   └── RequestAppointments.jsx # Appointment requests
│   │   │
│   │   └── reports/
│   │       ├── reportsSlice.js # Reports state
│   │       └── UploadReports.jsx # Upload reports
│   │
│   └── notifications/
│       ├── notificationsSlice.js # Notifications state
│       └── Notifications.jsx # System notifications
│
├── layouts/                  # Page layouts
│   ├── AuthLayout.jsx        # Layout for auth pages
│   ├── SuperAdminLayout.jsx  # Layout for super admin
│   └── SubAdminLayout.jsx    # Layout for sub admin
│
├── routes/                   # Routing configuration
│   ├── AppRoutes.jsx         # Main router component
│   ├── PrivateRoute.jsx      # Protected route component
│   ├── superAdminRoutes.js   # Super admin routes
│   └── subAdminRoutes.js     # Sub admin routes
│
├── utils/                    # Utility functions
│   ├── auth.js               # Authentication utilities
│   ├── validation.js         # Form validations
│   ├── formatters.js         # Data formatters
│   └── permissions.js        # Permission checks
│
├── hooks/                    # Custom React hooks
│   ├── useAuth.js            # Authentication hook
│   ├── usePagination.js      # Pagination hook
│   └── usePermissions.js     # Permissions hook
│
├── App.jsx                   # Main App component
├── main.jsx                  # Entry point
└── index.html                # HTML template
```

## Role-Based Features

### Super Admin Features
| Feature | Component Path | Description |
|---------|---------------|-------------|
| Dashboard Overview | `/features/superadmin/dashboard/SuperAdminDashboard.jsx` | KPIs, analytics, and hospital overview |
| Doctor Management | `/features/superadmin/doctors/ManageDoctors.jsx` | Add, edit, delete doctors and their permissions |
| Staff Management | `/features/superadmin/staff/ManageStaff.jsx` | Add, edit, delete staff members and their permissions |
| Master Scheduler | `/features/superadmin/scheduler/Scheduler.jsx` | Hospital-wide appointment scheduling system |
| Medical Records | `/features/superadmin/records/MedicalRecords.jsx` | Access and manage all medical records |
| Billing & Reports | `/features/superadmin/billing/BillingReports.jsx` | Financial reports and billing management |
| Notifications | `/features/notifications/Notifications.jsx` | System-wide notifications and alerts |

### Sub Admin (Doctors & Staff) Features
| Feature | Component Path | Description |
|---------|---------------|-------------|
| Dashboard | `/features/subadmin/dashboard/SubAdminDashboard.jsx` | Personalized dashboard with relevant KPIs |
| Schedule View | `/features/subadmin/schedule/ScheduleView.jsx` | Personal schedule and appointments |
| Patient List | `/features/subadmin/patients/PatientList.jsx` | View and search patients |
| Patient Notes | `/features/subadmin/patients/PatientNotes.jsx` | Update and manage patient notes |
| Request Appointments | `/features/subadmin/appointments/RequestAppointments.jsx` | Request and manage appointments |
| Upload Reports | `/features/subadmin/reports/UploadReports.jsx` | Upload patient reports and test results |

## State Management Structure
The application uses Redux Toolkit for state management with the following slice structure:

- `authSlice`: Authentication state, user data
- `doctorsSlice`: Doctors list and details
- `staffSlice`: Staff list and details
- `schedulerSlice`: Scheduling and appointments
- `patientsSlice`: Patients data
- `recordsSlice`: Medical records
- `billingSlice`: Billing and financial data
- `notificationsSlice`: System notifications
