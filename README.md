# Candidate Shortlisting Board

A full-stack web application for managing candidate applications with features like search, filtering, status management, and notes.

## 🎯 Project Overview

**Path Chosen:** Path A (React Frontend + Node.js/Express Backend)

This application provides a clean, intuitive interface for recruitment teams to:
- View and search candidate profiles
- Filter candidates by application status
- Shortlist or reject candidates
- Add and manage notes for each candidate

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **Axios** for API communication
- **CSS3** for styling
- Clean component architecture

### Backend
- **Node.js** with Express
- **CORS** enabled for cross-origin requests
- **In-memory data storage** (JavaScript arrays)
- RESTful API design
- MVC architecture pattern

---

## 📁 Project Structure

```
candidate-shortlisting/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── candidateController.js
│   │   ├── models/
│   │   │   └── candidateModel.js
│   │   ├── routes/
│   │   │   └── candidateRoutes.js
│   │   ├── data/
│   │   │   └── seedData.js
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CandidateList.jsx
│   │   │   ├── CandidateDetails.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── FilterBar.jsx
│   │   ├── services/
│   │   │   └── candidateService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Open a NEW terminal and navigate to frontend folder:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

### Access the Application

Open your browser and go to: **http://localhost:5173**

**Note:** Both backend and frontend must be running simultaneously.

---

## 🎨 Features Implemented

### ✅ Core Requirements

1. **Candidate List (Left Pane)**
   - Display all candidates with name, role, skills, experience level, and status
   - Search by name (real-time filtering)
   - Filter by status (Applied/Shortlisted/Rejected)
   - Sort alphabetically (A-Z)
   - Visual status indicators (color-coded badges)
   - Rejected candidates shown with reduced opacity

2. **Candidate Details (Right Pane)**
   - Full candidate information display
   - Contact details (email, phone)
   - Applied date
   - Skills display
   - Action buttons (Shortlist, Reject, Reset)
   - Button states (disabled when action already applied)

3. **Data Management**
   - 10 pre-seeded candidates with realistic data
   - Status values: APPLIED | SHORTLISTED | REJECTED
   - Proper data validation

### ✨ Bonus Features

4. **Notes System**
   - Add notes to any candidate
   - View all notes with timestamps
   - Delete individual notes
   - Note counter display

5. **UI/UX Enhancements**
   - Modern gradient header
   - Smooth transitions and hover effects
   - Selected candidate highlighting
   - Responsive design (mobile-friendly)
   - Loading states
   - Error handling with user feedback

---

## 🔌 API Endpoints

### Get All Candidates
```
GET /api/candidates
Query Parameters:
  - search: string (search by name)
  - status: string (filter by status)
  - sort: string (sort by name)

Response:
{
  "success": true,
  "data": [...candidates],
  "count": 10
}
```

### Get Single Candidate
```
GET /api/candidates/:id

Response:
{
  "success": true,
  "data": {...candidate}
}
```

### Update Candidate Status
```
PATCH /api/candidates/:id/status
Body: { "status": "SHORTLISTED" }

Response:
{
  "success": true,
  "message": "Status updated successfully",
  "data": {...updated candidate}
}
```

### Add Note
```
POST /api/candidates/:id/notes
Body: { "note": "Great technical skills" }

Response:
{
  "success": true,
  "message": "Note added successfully",
  "data": {...updated candidate}
}
```

### Delete Note
```
DELETE /api/candidates/:candidateId/notes/:noteId

Response:
{
  "success": true,
  "message": "Note deleted successfully",
  "data": {...updated candidate}
}
```

---

## 📊 Sample Data

The application comes pre-loaded with 10 candidates:

1. **Sarah Johnson** - Full Stack Intern (Applied)
2. **Michael Chen** - Backend Developer (Shortlisted)
3. **Emily Rodriguez** - Frontend Developer (Applied)
4. **David Kim** - DevOps Engineer (Rejected)
5. **Jessica Williams** - Full Stack Developer (Shortlisted)
6. **Alex Thompson** - Backend Intern (Applied)
7. **Priya Patel** - Full Stack Developer (Shortlisted)
8. **James Martinez** - Frontend Intern (Applied)
9. **Linda Anderson** - Backend Developer (Rejected)
10. **Robert Taylor** - Full Stack Developer (Shortlisted)

**Skills include:** React, Node.js, Laravel, PHP, MySQL, MongoDB, Docker, Kubernetes, AWS, TypeScript, Redux, GraphQL, Spring Boot, Java, PostgreSQL, etc.

---

## 🤔 Assumptions & Tradeoffs

### Assumptions Made

1. **In-Memory Storage**: Used JavaScript arrays instead of a database for simplicity and faster development. Data persists only during server runtime.

2. **Single User**: No authentication or multi-user support. All users see and modify the same data.

3. **Status Transition**: Any status can transition to any other status (including reverting from Rejected/Shortlisted back to Applied).

4. **Search**: Case-insensitive, partial matching on candidate names only.

5. **Notes**: No user attribution for notes since there's no authentication system.

### Tradeoffs

1. **Data Persistence**
   - **Choice**: In-memory storage
   - **Tradeoff**: Data lost on server restart vs. faster development
   - **Reason**: Focus on functionality over persistence for this assessment

2. **State Management**
   - **Choice**: React useState/useEffect
   - **Tradeoff**: Simpler code vs. potential prop drilling
   - **Reason**: App size doesn't justify Redux/Context API complexity

3. **Validation**
   - **Choice**: Basic server-side validation
   - **Tradeoff**: Less robust vs. faster implementation
   - **Reason**: Time constraint, focused on core features

4. **API Design**
   - **Choice**: Simple REST endpoints
   - **Tradeoff**: Multiple requests vs. single GraphQL query
   - **Reason**: Simpler to implement and understand

---

## 🚀 Future Improvements

### High Priority
1. **Database Integration**: Implement PostgreSQL/MongoDB for persistent storage
2. **Authentication**: Add user login and role-based access control
3. **Real-time Updates**: Use WebSockets for collaborative editing
4. **Pagination**: Handle large candidate lists efficiently
5. **Advanced Search**: Filter by skills, experience level, date range

### Medium Priority
6. **File Upload**: Allow resume/CV attachments
7. **Email Integration**: Send notifications to candidates
8. **Interview Scheduling**: Built-in calendar integration
9. **Bulk Actions**: Select multiple candidates for batch operations
10. **Export**: Download candidate data as CSV/PDF
11. **Audit Log**: Track all changes to candidate status

### Low Priority
12. **Dark Mode**: Theme toggle
13. **Keyboard Shortcuts**: Power user features
14. **Advanced Filtering**: Multiple filters, saved filter presets
15. **Analytics Dashboard**: Hiring metrics and statistics
16. **Mobile App**: Native mobile application

---

## 🐛 Known Issues & Limitations

1. **Data Loss**: Server restart clears all data
2. **No Undo**: Actions cannot be reversed (except manual status reset)
3. **Concurrent Updates**: Last write wins, no conflict resolution
4. **Limited Validation**: Minimal input sanitization
5. **No Rate Limiting**: API endpoints not protected
6. **Windows Firewall**: May need to allow Node.js through firewall

---

## 🧪 Testing

### Manual Testing Checklist

- [x] Search candidates by name
- [x] Filter by each status type
- [x] Sort candidates alphabetically
- [x] Click candidate to view details
- [x] Shortlist a candidate
- [x] Reject a candidate
- [x] Reset status to Applied
- [x] Add notes to candidates
- [x] Delete notes
- [x] Visual feedback for rejected candidates
- [x] Responsive design on mobile

### To Run Tests

Currently no automated tests. Future improvement would include:
- Unit tests with Jest
- Component tests with React Testing Library
- API tests with Supertest
- E2E tests with Cypress

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /F /PID <PID>

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

### Frontend Can't Connect to Backend
1. Ensure backend is running on port 5000
2. Check Windows Firewall settings
3. Verify CORS configuration in `server.js`
4. Try using `127.0.0.1` instead of `localhost`

### Module Not Found
```bash
# Reinstall dependencies
npm install
```

---

## 📝 Development Notes

### Code Organization
- **Components**: Reusable, single-responsibility components
- **Services**: API abstraction layer for clean separation
- **Models**: Data access layer with business logic
- **Controllers**: Request handling and response formatting

### Naming Conventions
- **Components**: PascalCase (e.g., `CandidateList.jsx`)
- **Functions**: camelCase (e.g., `fetchCandidates`)
- **CSS Classes**: kebab-case (e.g., `candidate-card`)
- **API Routes**: REST conventions (e.g., `/api/candidates/:id`)

---

## 👨‍💻 Author

Created as a coding assessment submission.

**Time Spent:** ~4 hours

**Focus Areas:**
- Clean, maintainable code
- Professional UI/UX
- Proper architecture and separation of concerns
- Complete feature implementation

---

## 📄 License

This project is created for assessment purposes.

---

## 🙏 Acknowledgments

- React and Vite teams for excellent developer experience
- Express.js for simple, powerful backend framework
- Inspiration from modern recruitment platforms like Greenhouse, Lever, and Workable