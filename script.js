// ===== GLOBAL VARIABLES =====
let currentMonth = 0;
let currentYear = 2026;
let toastTimeout;
let searchTimeout;
let isChatActive = false;
let currentTeacherTool = null;
let currentStudentTool = null;

// Calendar variables
let calendarCurrentDate = new Date(2026, 0, 1); // January 1, 2026
let calendarCurrentView = 'month';

// Classes Data
let classesData = [
    {
        id: "math101",
        name: "Mathematics 101",
        subject: "Algebra",
        grade: "Grade 10",
        teacher: "Dr. Sarah Johnson",
        students: 24,
        schedule: {
            days: ["Mon", "Wed", "Fri"],
            time: "9:00 AM - 10:30 AM",
            room: "Room 204"
        },
        description: "Introduction to algebraic concepts, equations, and problem-solving techniques.",
        status: "active",
        assignments: 8,
        announcements: [
            {
                id: 1,
                title: "Midterm Exam Schedule",
                content: "The midterm exam will be on January 25th. Please review chapters 1-3.",
                date: "Jan 10, 2026",
                priority: "high"
            },
            {
                id: 2,
                title: "Office Hours Update",
                content: "Office hours this week will be moved to Thursday 2-4 PM.",
                date: "Jan 8, 2026",
                priority: "normal"
            }
        ],
        studentsList: [
            { id: 1, name: "Alex Johnson", email: "alex.j@email.com", status: "active", grade: "A-" },
            { id: 2, name: "Maria Garcia", email: "maria.g@email.com", status: "active", grade: "B+" },
            { id: 3, name: "David Smith", email: "david.s@email.com", status: "active", grade: "B" },
            { id: 4, name: "Sarah Wilson", email: "sarah.w@email.com", status: "active", grade: "A" },
            { id: 5, name: "James Brown", email: "james.b@email.com", status: "inactive", grade: "C+" }
        ]
    },
    {
        id: "science",
        name: "Science Discovery",
        subject: "Physics",
        grade: "Grade 11",
        teacher: "Prof. Michael Chen",
        students: 18,
        schedule: {
            days: ["Tue", "Thu"],
            time: "1:00 PM - 2:30 PM",
            room: "Room 312"
        },
        description: "Explore fundamental physics concepts including motion, energy, and thermodynamics.",
        status: "active",
        assignments: 6,
        announcements: [
            {
                id: 1,
                title: "Lab Safety Reminder",
                content: "Remember to bring your lab coats and safety goggles for tomorrow's experiment.",
                date: "Jan 15, 2026",
                priority: "high"
            }
        ],
        studentsList: [
            { id: 1, name: "Emma Davis", email: "emma.d@email.com", status: "active", grade: "A-" },
            { id: 2, name: "Ryan Miller", email: "ryan.m@email.com", status: "active", grade: "B" },
            { id: 3, name: "Lisa Taylor", email: "lisa.t@email.com", status: "active", grade: "A" }
        ]
    },
    {
        id: "english",
        name: "Literature & Composition",
        subject: "English",
        grade: "Grade 12",
        teacher: "Ms. Emily Watson",
        students: 22,
        schedule: {
            days: ["Mon", "Wed"],
            time: "10:45 AM - 12:15 PM",
            room: "Room 105"
        },
        description: "Advanced literature analysis and composition writing skills development.",
        status: "upcoming",
        assignments: 0,
        announcements: [],
        studentsList: []
    },
    {
        id: "cs",
        name: "Computer Science Basics",
        subject: "Programming",
        grade: "All Levels",
        teacher: "Mr. Alex Rodriguez",
        students: 30,
        schedule: {
            days: ["Flexible"],
            time: "Self-paced Learning",
            room: "Online"
        },
        description: "Introduction to programming concepts using Python and computational thinking.",
        status: "ongoing",
        assignments: 4,
        announcements: [
            {
                id: 1,
                title: "Python Installation Guide",
                content: "Please install Python 3.8 or higher before the first class.",
                date: "Jan 5, 2026",
                priority: "normal"
            }
        ],
        studentsList: [
            { id: 1, name: "Tom Wilson", email: "tom.w@email.com", status: "active", grade: "A" },
            { id: 2, name: "Sophie Clark", email: "sophie.c@email.com", status: "active", grade: "B+" }
        ]
    }
];

// Assignments Data
let assignmentsData = {
    teacher: [
        {
            id: "assign1",
            title: "Algebra Chapter 3 Quiz",
            description: "Solving linear equations with multiple variables. Submit your solutions showing all work.",
            classId: "math101",
            className: "Mathematics 101",
            dueDate: "2026-01-25",
            points: 100,
            type: "quiz",
            submissions: 24,
            totalStudents: 28,
            status: "active",
            attachments: ["worksheet.pdf", "examples.docx"],
            submissionsList: [
                { studentId: 1, name: "Alex Johnson", submitted: true, date: "2026-01-20", grade: 92, feedback: "Excellent work!" },
                { studentId: 2, name: "Maria Garcia", submitted: true, date: "2026-01-21", grade: 88, feedback: "Good effort, check step 3." },
                { studentId: 3, name: "David Smith", submitted: false, date: null, grade: null, feedback: null }
            ]
        },
        {
            id: "assign2",
            title: "Science Lab Report",
            description: "Physics experiment analysis on motion and velocity. Include graphs and calculations.",
            classId: "science",
            className: "Science Discovery",
            dueDate: "2026-01-28",
            points: 100,
            type: "lab",
            submissions: 18,
            totalStudents: 18,
            status: "grading",
            attachments: ["lab_instructions.pdf"],
            submissionsList: [
                { studentId: 1, name: "Emma Davis", submitted: true, date: "2026-01-20", grade: 92, feedback: "Well documented experiment." },
                { studentId: 2, name: "Ryan Miller", submitted: true, date: "2026-01-21", grade: 85, feedback: "Good analysis." }
            ]
        },
        {
            id: "assign3",
            title: "Literature Essay",
            description: "Analysis of Shakespeare's sonnets. 1500-2000 words with proper citations.",
            classId: "english",
            className: "Literature & Composition",
            dueDate: "2026-01-30",
            points: 100,
            type: "essay",
            submissions: 15,
            totalStudents: 22,
            status: "active",
            attachments: ["essay_guidelines.pdf", "rubric.docx"],
            submissionsList: []
        }
    ],
    student: [
        {
            id: "assign1",
            title: "Algebra Chapter 3 Quiz",
            description: "Solving linear equations with multiple variables. Submit your solutions showing all work.",
            classId: "math101",
            className: "Mathematics 101",
            dueDate: "2026-01-25",
            submittedDate: null,
            points: 100,
            grade: null,
            type: "quiz",
            status: "pending",
            attachments: ["my_solutions.pdf"],
            feedback: null
        },
        {
            id: "assign2",
            title: "Science Lab Report",
            description: "Physics experiment analysis on motion and velocity. Include graphs and calculations.",
            classId: "science",
            className: "Science Discovery",
            dueDate: "2026-01-28",
            submittedDate: "2026-01-20",
            points: 100,
            grade: 92,
            type: "lab",
            status: "submitted",
            attachments: ["lab_report.pdf", "data.xlsx"],
            feedback: "Excellent analysis! Your graphs are very clear."
        },
        {
            id: "assign3",
            title: "Literature Essay",
            description: "Analysis of Shakespeare's sonnets. 1500-2000 words with proper citations.",
            classId: "english",
            className: "Literature & Composition",
            dueDate: "2026-01-30",
            submittedDate: null,
            points: 100,
            grade: null,
            type: "essay",
            status: "upcoming",
            attachments: [],
            feedback: null
        },
        {
            id: "assign4",
            title: "Programming Project",
            description: "Create a simple calculator program in Python with GUI interface.",
            classId: "cs",
            className: "Computer Science Basics",
            dueDate: "2026-01-15",
            submittedDate: null,
            points: 100,
            grade: null,
            type: "project",
            status: "overdue",
            attachments: [],
            feedback: null
        }
    ]
};

// Calendar Events Data
let calendarEvents = [
    {
        id: 'event1',
        title: 'Mathematics Midterm',
        description: 'Midterm examination covering chapters 1-3',
        date: '2026-01-15',
        startTime: '10:00',
        endTime: '12:00',
        type: 'exam',
        color: '#EA4335',
        location: 'Room 204',
        class: 'Mathematics 101',
        recurring: false
    },
    {
        id: 'event2',
        title: 'Science Project Due',
        description: 'Submit physics experiment report',
        date: '2026-01-18',
        startTime: '23:59',
        endTime: '23:59',
        type: 'assignment',
        color: '#34A853',
        location: 'Online Submission',
        class: 'Science Discovery',
        recurring: false
    },
    {
        id: 'event3',
        title: 'History Live Lecture',
        description: 'Live virtual lecture on World History',
        date: '2026-01-22',
        startTime: '14:00',
        endTime: '15:30',
        type: 'class',
        color: '#4285F4',
        location: 'Virtual',
        class: 'History 101',
        recurring: false
    }
];

// Search data
const searchData = [
    {
        id: 1,
        title: "Mathematics 101",
        description: "Introduction to algebraic concepts, equations, and problem-solving techniques.",
        type: "class",
        icon: "class",
        category: "Algebra • Grade 10",
        section: "classes"
    },
    {
        id: 2,
        title: "Science Discovery",
        description: "Explore fundamental physics concepts including motion, energy, and thermodynamics.",
        type: "class",
        icon: "class",
        category: "Physics • Grade 11",
        section: "classes"
    },
    {
        id: 3,
        title: "Teacher Hub",
        description: "Tools and resources for effective teaching and classroom management.",
        type: "teacher",
        icon: "teacher",
        category: "Teaching Tools",
        section: "teacherHub"
    },
    {
        id: 4,
        title: "Student Hub",
        description: "Learning resources and tools for students to track progress and access materials.",
        type: "student",
        icon: "student",
        category: "Student Resources",
        section: "studentHub"
    },
    {
        id: 5,
        title: "Thomas' Calculus",
        description: "Comprehensive guide to calculus concepts with practical applications and advanced topics.",
        type: "book",
        icon: "book",
        category: "Mathematics • 14th Edition",
        section: "books"
    },
    {
        id: 6,
        title: "Advanced Calculus",
        description: "Advanced calculus concepts for engineering and physics students with real-world applications.",
        type: "book",
        icon: "book",
        category: "Multivariable • Engineering",
        section: "books"
    },
    {
        id: 7,
        title: "Algebra Chapter 3 Quiz",
        description: "Solving linear equations with multiple variables. Due January 25, 2026.",
        type: "assignment",
        icon: "assignment",
        category: "Mathematics 101 • 15% of grade",
        section: "assignments"
    },
    {
        id: 8,
        title: "Science Lab Report",
        description: "Physics experiment analysis on motion and velocity. Include graphs and calculations.",
        type: "assignment",
        icon: "assignment",
        category: "Science Discovery • 20% of grade",
        section: "assignments"
    },
    {
        id: 9,
        title: "Create Assignment",
        description: "Design and distribute assignments with multimedia support.",
        type: "teacher",
        icon: "teacher",
        category: "Teacher Hub Tool",
        section: "teacherHub"
    },
    {
        id: 10,
        title: "Grade Submissions",
        description: "Review and grade student work with feedback tools.",
        type: "teacher",
        icon: "teacher",
        category: "Teacher Hub Tool",
        section: "teacherHub"
    },
    {
        id: 11,
        title: "My Courses",
        description: "Access all enrolled courses and learning materials.",
        type: "student",
        icon: "student",
        category: "Student Hub Tool",
        section: "studentHub"
    },
    {
        id: 12,
        title: "Submit Work",
        description: "Upload assignments using multiple formats and file types.",
        type: "student",
        icon: "student",
        category: "Student Hub Tool",
        section: "studentHub"
    },
    {
        id: 13,
        title: "Discrete Mathematics",
        description: "Essential concepts for computer science and mathematics students with practical examples.",
        type: "book",
        icon: "book",
        category: "Computer Science • 8th Edition",
        section: "books"
    },
    {
        id: 14,
        title: "Literature & Composition",
        description: "Advanced literature analysis and composition writing skills development.",
        type: "class",
        icon: "class",
        category: "English • Grade 12",
        section: "classes"
    },
    {
        id: 15,
        title: "Computer Science Basics",
        description: "Introduction to programming concepts using Python and computational thinking.",
        type: "class",
        icon: "class",
        category: "Programming • All Levels",
        section: "classes"
    }
];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('fade-out');
        setTimeout(() => {
            document.getElementById('loadingScreen').style.display = 'none';
        }, 500);
    }, 1500);

    // Initialize all components
    initNavigation();
    initButtons();
    initModals();
    initToast();
    initSearch();
    initBookLinks();
    initHelpCenter();
    initResponsive();
    initAnimations();
    initClasses();
    initAssignments();
    initTeacherHub();
    initStudentHub();
    
    // Initialize calendar after a slight delay to ensure DOM is ready
    setTimeout(() => {
        initCalendar();
    }, 100);

    // Show welcome notification
    setTimeout(() => {
        showToast('Welcome to StudyAtrium! All modules are now active.', 'success');
    }, 2000);
}

// ===== CALENDAR FUNCTIONS =====
function initCalendar() {
    console.log('Initializing calendar...');
    
    const prevMonthBtn = document.getElementById('prevMonthBtn');
    const nextMonthBtn = document.getElementById('nextMonthBtn');
    const todayBtn = document.getElementById('todayBtn');
    const addEventBtn = document.getElementById('addEventBtn');
    const refreshEventsBtn = document.getElementById('refreshEventsBtn');
    const viewToggles = document.querySelectorAll('.view-toggle');
    const filterCheckboxes = document.querySelectorAll('.filter-options input[type="checkbox"]');
    
    // Set current date to January 2026
    calendarCurrentDate = new Date(2026, 0, 1);
    
    // Initial render
    renderCalendar();
    updateEventsList();
    
    // Navigation buttons
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            if (calendarCurrentView === 'month') {
                calendarCurrentDate.setMonth(calendarCurrentDate.getMonth() - 1);
            } else if (calendarCurrentView === 'week') {
                calendarCurrentDate.setDate(calendarCurrentDate.getDate() - 7);
            } else {
                calendarCurrentDate.setDate(calendarCurrentDate.getDate() - 1);
            }
            renderCalendar();
            updateEventsList();
        });
    }
    
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            if (calendarCurrentView === 'month') {
                calendarCurrentDate.setMonth(calendarCurrentDate.getMonth() + 1);
            } else if (calendarCurrentView === 'week') {
                calendarCurrentDate.setDate(calendarCurrentDate.getDate() + 7);
            } else {
                calendarCurrentDate.setDate(calendarCurrentDate.getDate() + 1);
            }
            renderCalendar();
            updateEventsList();
        });
    }
    
    // Today button
    if (todayBtn) {
        todayBtn.addEventListener('click', () => {
            calendarCurrentDate = new Date();
            renderCalendar();
            updateEventsList();
            showToast('Jumped to today', 'info');
        });
    }
    
    // View toggles
    if (viewToggles.length > 0) {
        viewToggles.forEach(toggle => {
            toggle.addEventListener('click', function() {
                const view = this.getAttribute('data-view');
                
                // Update active toggle
                viewToggles.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Switch view
                document.querySelectorAll('.calendar-view').forEach(v => v.classList.remove('active'));
                const targetView = document.querySelector(`.${view}-view`);
                if (targetView) {
                    targetView.classList.add('active');
                }
                calendarCurrentView = view;
                
                renderCalendar();
                showToast(`Switched to ${view} view`, 'info');
            });
        });
    }
    
    // Add event button
    if (addEventBtn) {
        addEventBtn.addEventListener('click', () => {
            openAddEventModal();
        });
    }
    
    // Refresh events button
    if (refreshEventsBtn) {
        refreshEventsBtn.addEventListener('click', () => {
            updateEventsList();
            showToast('Events refreshed', 'info');
        });
    }
    
    // Filter checkboxes
    if (filterCheckboxes.length > 0) {
        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                renderCalendar();
                updateEventsList();
            });
        });
    }
}

function renderCalendar() {
    console.log('Rendering calendar...', calendarCurrentView);
    
    if (calendarCurrentView === 'month') {
        renderMonthView();
    } else if (calendarCurrentView === 'week') {
        renderWeekView();
    } else {
        renderDayView();
    }
}
function renderMonthView() {
    const calendarDays = document.getElementById('calendarDays');
    const currentMonthElement = document.getElementById('currentMonth');
    
    if (!calendarDays || !currentMonthElement) {
        console.error('Calendar elements not found');
        return;
    }
    
    const year = calendarCurrentDate.getFullYear();
    const month = calendarCurrentDate.getMonth();
    
    // Update month display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    currentMonthElement.textContent = `${monthNames[month]} ${year}`;
    
    // Get first and last day of month
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    // Clear previous days
    calendarDays.innerHTML = '';
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        const prevMonthDay = new Date(year, month, 0 - (startingDay - i - 1));
        emptyDay.textContent = prevMonthDay.getDate();
        calendarDays.appendChild(emptyDay);
    }
    
    // Add days of current month
    const today = new Date();
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        dayElement.setAttribute('data-date', dateStr);
        
        // Day number
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = day;
        dayElement.appendChild(dayNumber);
        
        // Highlight today
        if (isCurrentMonth && day === today.getDate()) {
            dayElement.classList.add('current');
        }
        
        // Add events for this day
        const dayEvents = getEventsForDate(dateStr);
        
        if (dayEvents.length > 0) {
            const eventsContainer = document.createElement('div');
            eventsContainer.className = 'day-events';
            
            dayEvents.slice(0, 3).forEach(event => {
                const eventDot = document.createElement('div');
                eventDot.className = 'event-dot';
                eventDot.style.backgroundColor = event.color;
                eventDot.setAttribute('title', event.title);
                eventsContainer.appendChild(eventDot);
            });
            
            if (dayEvents.length > 3) {
                const moreEvents = document.createElement('div');
                moreEvents.className = 'more-events';
                moreEvents.textContent = `+${dayEvents.length - 3} more`;
                eventsContainer.appendChild(moreEvents);
            }
            
            dayElement.appendChild(eventsContainer);
        }
        
        // Add click event
        dayElement.addEventListener('click', () => {
            const clickedDate = new Date(year, month, day);
            openDayView(clickedDate);
        });
        
        calendarDays.appendChild(dayElement);
    }
    
    // Fill remaining empty cells to complete the grid (42 cells = 6 weeks)
    const totalCells = 42;
    const cellsSoFar = startingDay + daysInMonth;
    const remainingCells = totalCells - cellsSoFar;
    
    for (let i = 1; i <= remainingCells; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        const nextMonthDay = new Date(year, month + 1, i);
        emptyDay.textContent = nextMonthDay.getDate();
        calendarDays.appendChild(emptyDay);
    }
}

function renderWeekView() {
    const weekHeader = document.getElementById('weekHeader');
    const weekTimeline = document.getElementById('weekTimeline');
    
    if (!weekHeader || !weekTimeline) return;
    
    // Clear previous content
    weekHeader.innerHTML = '';
    weekTimeline.innerHTML = '';
    
    // Get start of week (Sunday)
    const weekStart = new Date(calendarCurrentDate);
    weekStart.setDate(calendarCurrentDate.getDate() - calendarCurrentDate.getDay());
    
    // Create week header
    const daysRow = document.createElement('div');
    daysRow.className = 'week-days';
    
    for (let i = 0; i < 7; i++) {
        const dayDate = new Date(weekStart);
        dayDate.setDate(weekStart.getDate() + i);
        
        const dayCell = document.createElement('div');
        dayCell.className = 'week-day';
        if (dayDate.toDateString() === new Date().toDateString()) {
            dayCell.classList.add('current');
        }
        
        const dayName = document.createElement('div');
        dayName.className = 'day-name';
        dayName.textContent = dayDate.toLocaleDateString('en-US', { weekday: 'short' });
        
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = dayDate.getDate();
        
        dayCell.appendChild(dayName);
        dayCell.appendChild(dayNumber);
        
        // Add events for this day
        const dateStr = dayDate.toISOString().split('T')[0];
        const dayEvents = getEventsForDate(dateStr);
        
        if (dayEvents.length > 0) {
            const eventsCount = document.createElement('div');
            eventsCount.className = 'events-count';
            eventsCount.textContent = `${dayEvents.length} event${dayEvents.length !== 1 ? 's' : ''}`;
            dayCell.appendChild(eventsCount);
        }
        
        dayCell.addEventListener('click', () => {
            openDayView(dayDate);
        });
        
        daysRow.appendChild(dayCell);
    }
    
    weekHeader.appendChild(daysRow);
}

function renderDayView() {
    const dayHeader = document.getElementById('dayHeader');
    const dayTimeline = document.getElementById('dayTimeline');
    
    if (!dayHeader || !dayTimeline) return;
    
    // Clear previous content
    dayHeader.innerHTML = '';
    dayTimeline.innerHTML = '';
    
    // Create day header
    const dayInfo = document.createElement('div');
    dayInfo.className = 'day-info';
    
    const dayName = document.createElement('div');
    dayName.className = 'day-name';
    dayName.textContent = calendarCurrentDate.toLocaleDateString('en-US', { weekday: 'long' });
    
    const fullDate = document.createElement('div');
    fullDate.className = 'full-date';
    fullDate.textContent = calendarCurrentDate.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
    });
    
    dayInfo.appendChild(dayName);
    dayInfo.appendChild(fullDate);
    dayHeader.appendChild(dayInfo);
}

function getEventsForDate(dateStr) {
    const filterClasses = document.getElementById('filterClasses');
    const filterAssignments = document.getElementById('filterAssignments');
    const filterExams = document.getElementById('filterExams');
    const filterPersonal = document.getElementById('filterPersonal');
    
    const activeFilters = [];
    if (filterClasses && filterClasses.checked) activeFilters.push('class');
    if (filterAssignments && filterAssignments.checked) activeFilters.push('assignment');
    if (filterExams && filterExams.checked) activeFilters.push('exam');
    if (filterPersonal && filterPersonal.checked) activeFilters.push('personal', 'other');
    
    return calendarEvents.filter(event => {
        // Check if event matches date
        if (event.date !== dateStr) return false;
        
        // Check if event type matches active filters
        return activeFilters.includes(event.type);
    });
}

function updateEventsList() {
    const eventsList = document.getElementById('eventsList');
    if (!eventsList) return;
    
    // Get next 7 days
    const nextWeek = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        nextWeek.push(date.toISOString().split('T')[0]);
    }
    
    // Get events for next 7 days
    const upcomingEvents = [];
    nextWeek.forEach(date => {
        const events = getEventsForDate(date);
        events.forEach(event => {
            upcomingEvents.push({
                ...event,
                displayDate: new Date(date).toLocaleDateString('en-US', { 
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                })
            });
        });
    });
    
    // Sort by date and time
    upcomingEvents.sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.startTime || '00:00'}`);
        const dateB = new Date(`${b.date}T${b.startTime || '00:00'}`);
        return dateA - dateB;
    });
    
    // Display events
    eventsList.innerHTML = '';
    
    if (upcomingEvents.length === 0) {
        eventsList.innerHTML = `
            <div class="no-events">
                <i class="far fa-calendar-check"></i>
                <p>No upcoming events</p>
                <button class="btn btn-outline btn-small" id="addFirstEventBtn">Add Event</button>
            </div>
        `;
        
        const addFirstEventBtn = document.getElementById('addFirstEventBtn');
        if (addFirstEventBtn) {
            addFirstEventBtn.addEventListener('click', () => {
                openAddEventModal();
            });
        }
    } else {
        upcomingEvents.slice(0, 10).forEach(event => {
            const eventItem = document.createElement('div');
            eventItem.className = 'event-item';
            eventItem.setAttribute('data-id', event.id);
            
            const eventDot = document.createElement('div');
            eventDot.className = 'event-dot';
            eventDot.style.backgroundColor = event.color;
            
            const eventContent = document.createElement('div');
            eventContent.className = 'event-content';
            
            const eventHeader = document.createElement('div');
            eventHeader.className = 'event-header';
            
            const eventTitle = document.createElement('div');
            eventTitle.className = 'event-title';
            eventTitle.textContent = event.title;
            
            const eventDate = document.createElement('div');
            eventDate.className = 'event-date';
            eventDate.textContent = event.displayDate;
            
            eventHeader.appendChild(eventTitle);
            eventHeader.appendChild(eventDate);
            
            const eventDetails = document.createElement('div');
            eventDetails.className = 'event-details';
            
            if (event.startTime && event.endTime) {
                const eventTime = document.createElement('div');
                eventTime.className = 'event-time';
                eventTime.innerHTML = `<i class="far fa-clock"></i> ${event.startTime} - ${event.endTime}`;
                eventDetails.appendChild(eventTime);
            }
            
            if (event.location) {
                const eventLocation = document.createElement('div');
                eventLocation.className = 'event-location';
                eventLocation.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${event.location}`;
                eventDetails.appendChild(eventLocation);
            }
            
            if (event.class) {
                const eventClass = document.createElement('div');
                eventClass.className = 'event-class';
                eventClass.innerHTML = `<i class="fas fa-book"></i> ${event.class}`;
                eventDetails.appendChild(eventClass);
            }
            
            eventContent.appendChild(eventHeader);
            eventContent.appendChild(eventDetails);
            
            const eventActions = document.createElement('div');
            eventActions.className = 'event-actions';
            eventActions.innerHTML = `
                <button class="btn-action view-event">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action edit-event">
                    <i class="fas fa-edit"></i>
                </button>
            `;
            
            eventItem.appendChild(eventDot);
            eventItem.appendChild(eventContent);
            eventItem.appendChild(eventActions);
            
            eventsList.appendChild(eventItem);
        });
        
        // Add event listeners
        document.querySelectorAll('.view-event').forEach(btn => {
            btn.addEventListener('click', function() {
                const eventId = this.closest('.event-item').getAttribute('data-id');
                const event = calendarEvents.find(e => e.id === eventId);
                if (event) openEventDetailsModal(event);
            });
        });
        
        document.querySelectorAll('.edit-event').forEach(btn => {
            btn.addEventListener('click', function() {
                const eventId = this.closest('.event-item').getAttribute('data-id');
                const event = calendarEvents.find(e => e.id === eventId);
                if (event) openEditEventModal(event);
            });
        });
    }
}

function openDayView(date) {
    // Switch to day view
    document.querySelectorAll('.view-toggle').forEach(t => t.classList.remove('active'));
    const dayToggle = document.querySelector('.view-toggle[data-view="day"]');
    if (dayToggle) dayToggle.classList.add('active');
    
    document.querySelectorAll('.calendar-view').forEach(v => v.classList.remove('active'));
    const dayView = document.querySelector('.day-view');
    if (dayView) dayView.classList.add('active');
    
    calendarCurrentView = 'day';
    calendarCurrentDate = date;
    renderCalendar();
    updateEventsList();
}

function openAddEventModal(date = null, hour = null) {
    const modalHTML = `
        <div class="modal" id="addEventModal">
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h2>Add New Event</h2>
                    <button class="modal-close" id="closeAddEventModal">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="eventForm">
                        <div class="form-group">
                            <label for="eventTitle">Event Title *</label>
                            <input type="text" id="eventTitle" placeholder="Enter event title" required>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label for="eventDate">Date *</label>
                                <input type="date" id="eventDate" required>
                            </div>
                            <div class="form-group">
                                <label for="eventType">Type *</label>
                                <select id="eventType" required>
                                    <option value="">Select type</option>
                                    <option value="class">Class</option>
                                    <option value="assignment">Assignment</option>
                                    <option value="exam">Exam</option>
                                    <option value="personal">Personal</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label for="startTime">Start Time</label>
                                <input type="time" id="startTime">
                            </div>
                            <div class="form-group">
                                <label for="endTime">End Time</label>
                                <input type="time" id="endTime">
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="eventDescription">Description</label>
                            <textarea id="eventDescription" rows="3" placeholder="Enter event description"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="eventLocation">Location</label>
                            <input type="text" id="eventLocation" placeholder="Enter location">
                        </div>
                        
                        <div class="form-group">
                            <label for="eventClass">Related Class (optional)</label>
                            <select id="eventClass">
                                <option value="">Select class</option>
                                <option value="Mathematics 101">Mathematics 101</option>
                                <option value="Science Discovery">Science Discovery</option>
                                <option value="Literature & Composition">Literature & Composition</option>
                                <option value="Computer Science Basics">Computer Science Basics</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="eventColor">Color</label>
                            <div class="color-picker">
                                <input type="color" id="eventColor" value="#4285F4">
                                <div class="color-options">
                                    <div class="color-option" style="background-color: #4285F4;" data-color="#4285F4"></div>
                                    <div class="color-option" style="background-color: #EA4335;" data-color="#EA4335"></div>
                                    <div class="color-option" style="background-color: #34A853;" data-color="#34A853"></div>
                                    <div class="color-option" style="background-color: #FBBC05;" data-color="#FBBC05"></div>
                                    <div class="color-option" style="background-color: #9C27B0;" data-color="#9C27B0"></div>
                                    <div class="color-option" style="background-color: #00B2A9;" data-color="#00B2A9"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="checkbox-container">
                                <input type="checkbox" id="isRecurring">
                                <span class="checkmark"></span>
                                Recurring event
                            </label>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn btn-outline" id="cancelEventBtn">Cancel</button>
                            <button type="submit" class="btn btn-teal">Save Event</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('addEventModal');
    const closeBtn = document.getElementById('closeAddEventModal');
    const cancelBtn = document.getElementById('cancelEventBtn');
    const form = document.getElementById('eventForm');
    const colorOptions = modal.querySelectorAll('.color-option');
    
    // Set default date and time
    const dateInput = document.getElementById('eventDate');
    const startTimeInput = document.getElementById('startTime');
    
    if (date) {
        dateInput.value = date.toISOString().split('T')[0];
    } else {
        dateInput.value = new Date().toISOString().split('T')[0];
    }
    
    if (hour !== null) {
        startTimeInput.value = `${hour.toString().padStart(2, '0')}:00`;
        const endHour = (hour + 1) % 24;
        document.getElementById('endTime').value = `${endHour.toString().padStart(2, '0')}:00`;
    }
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Color picker
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            document.getElementById('eventColor').value = color;
        });
    });
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('eventTitle').value;
        const date = document.getElementById('eventDate').value;
        const type = document.getElementById('eventType').value;
        const color = document.getElementById('eventColor').value;
        
        if (!title || !date || !type) {
            showToast('Please fill in all required fields', 'error');
            return;
        }
        
        // Create new event
        const newEvent = {
            id: `event${Date.now()}`,
            title: title,
            description: document.getElementById('eventDescription').value,
            date: date,
            startTime: document.getElementById('startTime').value || null,
            endTime: document.getElementById('endTime').value || null,
            type: type,
            color: color,
            location: document.getElementById('eventLocation').value,
            class: document.getElementById('eventClass').value,
            recurring: document.getElementById('isRecurring').checked
        };
        
        // Add to calendar events
        calendarEvents.push(newEvent);
        
        showToast(`Event "${title}" added to calendar`, 'success');
        closeModal();
        
        // Refresh calendar
        setTimeout(() => {
            renderCalendar();
            updateEventsList();
        }, 500);
    });
}

function openEventDetailsModal(event) {
    const modalHTML = `
        <div class="modal" id="eventDetailsModal">
            <div class="modal-content" style="max-width: 500px;">
                <div class="modal-header">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div class="event-type-badge" style="background-color: ${event.color};"></div>
                        <h2>${event.title}</h2>
                    </div>
                    <button class="modal-close" id="closeEventDetailsModal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="event-details-content">
                        <div class="detail-row">
                            <i class="far fa-calendar"></i>
                            <div>
                                <div class="detail-label">Date</div>
                                <div class="detail-value">${new Date(event.date).toLocaleDateString('en-US', { 
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}</div>
                            </div>
                        </div>
                        
                        ${event.startTime && event.endTime ? `
                        <div class="detail-row">
                            <i class="far fa-clock"></i>
                            <div>
                                <div class="detail-label">Time</div>
                                <div class="detail-value">${event.startTime} - ${event.endTime}</div>
                            </div>
                        </div>
                        ` : ''}
                        
                        ${event.location ? `
                        <div class="detail-row">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                            <div class="detail-label">Location</div>
                                <div class="detail-value">${event.location}</div>
                            </div>
                        </div>
                        ` : ''}
                        
                        ${event.class ? `
                        <div class="detail-row">
                            <i class="fas fa-book"></i>
                            <div>
                                <div class="detail-label">Class</div>
                                <div class="detail-value">${event.class}</div>
                            </div>
                        </div>
                        ` : ''}
                        
                        <div class="detail-row">
                            <i class="fas fa-tag"></i>
                            <div>
                                <div class="detail-label">Type</div>
                                <div class="detail-value">${event.type.charAt(0).toUpperCase() + event.type.slice(1)}</div>
                            </div>
                        </div>
                        
                        ${event.description ? `
                        <div class="detail-row full">
                            <i class="far fa-file-alt"></i>
                            <div>
                                <div class="detail-label">Description</div>
                                <div class="detail-value">${event.description}</div>
                            </div>
                        </div>
                        ` : ''}
                    </div>
                    
                    <div class="modal-actions" style="margin-top: 2rem;">
                        <button class="btn btn-outline" id="deleteEventBtn">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                        <button class="btn btn-teal" id="editEventBtn">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('eventDetailsModal');
    const closeBtn = document.getElementById('closeEventDetailsModal');
    const deleteBtn = document.getElementById('deleteEventBtn');
    const editBtn = document.getElementById('editEventBtn');
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Delete button
    deleteBtn.addEventListener('click', () => {
        if (confirm(`Are you sure you want to delete "${event.title}"?`)) {
            calendarEvents = calendarEvents.filter(e => e.id !== event.id);
            showToast(`Event "${event.title}" deleted`, 'success');
            closeModal();
            
            // Refresh calendar
            setTimeout(() => {
                renderCalendar();
                updateEventsList();
            }, 500);
        }
    });
    
    // Edit button
    editBtn.addEventListener('click', () => {
        closeModal();
        setTimeout(() => {
            openEditEventModal(event);
        }, 300);
    });
}

function openEditEventModal(event) {
    // Similar to add event modal but pre-filled with event data
    showToast('Edit event feature coming soon!', 'info');
}

// ===== MY CLASSES FUNCTIONS =====
function initClasses() {
    const joinClassBtn = document.getElementById('joinClassBtn');
    const classCards = document.querySelectorAll('.class-card');
    
    // Join Class button - opens modal
    if (joinClassBtn) {
        joinClassBtn.addEventListener('click', () => {
            openJoinClassModal();
        });
    }
    
    // Initialize class card buttons
    classCards.forEach(card => {
        const className = card.querySelector('h3').textContent;
        const classId = getClassIdByName(className);
        
        // Enter Class button
        const enterBtn = card.querySelector('.enter-class, .join-class');
        if (enterBtn) {
            enterBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const classData = getClassData(classId);
                if (classData) {
                    openClassDetailsModal(classData);
                }
            });
        }
        
        // Assignments button
        const assignmentsBtn = card.querySelector('.view-assignments');
        if (assignmentsBtn) {
            assignmentsBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                openClassAssignments(classId);
            });
        }
        
        // Syllabus button
        const syllabusBtn = card.querySelector('.view-syllabus');
        if (syllabusBtn) {
            syllabusBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                openClassSyllabus(classId);
            });
        }
        
        // Progress button
        const progressBtn = card.querySelector('.view-progress');
        if (progressBtn) {
            progressBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                openClassProgress(classId);
            });
        }
        
        // Make entire card clickable (except buttons)
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn') && !e.target.closest('.class-actions')) {
                const classData = getClassData(classId);
                if (classData) {
                    openClassDetailsModal(classData);
                }
            }
        });
    });
    
    // Load class data into cards
    loadClassesData();
}

function loadClassesData() {
    const classCards = document.querySelectorAll('.class-card');
    
    classCards.forEach(card => {
        const className = card.querySelector('h3').textContent;
        const classData = getClassData(getClassIdByName(className));
        
        if (classData) {
            // Update student count
            const metaText = card.querySelector('.class-meta');
            if (metaText && classData.students) {
                const parts = metaText.textContent.split('•');
                if (parts.length >= 2) {
                    parts[2] = `${classData.students} students`;
                    metaText.textContent = parts.join(' • ');
                }
            }
            
            // Update status
            const statusElement = card.querySelector('.class-status');
            if (statusElement) {
                switch(classData.status) {
                    case 'active':
                        statusElement.textContent = 'Active';
                        statusElement.className = 'class-status active';
                        break;
                    case 'upcoming':
                        statusElement.textContent = 'Starts Jan 20';
                        statusElement.className = 'class-status upcoming';
                        break;
                    case 'ongoing':
                        statusElement.textContent = 'Ongoing';
                        statusElement.className = 'class-status ongoing';
                        break;
                }
            }
        }
    });
}

function getClassData(classId) {
    return classesData.find(c => c.id === classId);
}

function getClassIdByName(className) {
    const classMap = {
        'Mathematics 101': 'math101',
        'Science Discovery': 'science',
        'Literature & Composition': 'english',
        'Computer Science Basics': 'cs'
    };
    return classMap[className];
}

function openJoinClassModal() {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="joinClassModal">
            <div class="modal-content" style="max-width: 500px;">
                <div class="modal-header">
                    <h2>Join a Class</h2>
                    <button class="modal-close" id="closeJoinClassModal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="join-class-form">
                        <div class="form-group">
                            <label for="classCodeInput">Class Code</label>
                            <input type="text" id="classCodeInput" class="class-code-input" 
                                   placeholder="Enter 6-digit code" maxlength="6" 
                                   pattern="[A-Z0-9]{6}">
                            <small class="form-text">Enter the 6-digit code provided by your teacher</small>
                        </div>
                        <div class="form-group">
                            <label for="studentNameInput">Your Name</label>
                            <input type="text" id="studentNameInput" placeholder="Enter your full name">
                        </div>
                        <div class="form-group">
                            <label for="studentEmailInput">Email Address</label>
                            <input type="email" id="studentEmailInput" placeholder="Enter your email">
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-outline" id="cancelJoinBtn">Cancel</button>
                            <button type="button" class="btn btn-teal" id="submitJoinBtn">Join Class</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('joinClassModal');
    const closeBtn = document.getElementById('closeJoinClassModal');
    const cancelBtn = document.getElementById('cancelJoinBtn');
    const submitBtn = document.getElementById('submitJoinBtn');
    const codeInput = document.getElementById('classCodeInput');
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Submit join request
    submitBtn.addEventListener('click', () => {
        const code = codeInput.value.trim().toUpperCase();
        const name = document.getElementById('studentNameInput').value.trim();
        const email = document.getElementById('studentEmailInput').value.trim();
        
        if (!code || code.length !== 6) {
            showToast('Please enter a valid 6-digit class code', 'error');
            return;
        }
        
        if (!name || !email) {
            showToast('Please enter your name and email', 'error');
            return;
        }
        
        // Simulate class joining
        showToast(`Joining class with code ${code}...`, 'info');
        
        setTimeout(() => {
            closeModal();
            showToast(`Successfully joined class! Welcome, ${name}`, 'success');
            
            // Add to classesData (simulated)
            const newClass = {
                id: `new-${Date.now()}`,
                name: `Class ${code}`,
                subject: "New Subject",
                grade: "New Grade",
                teacher: "Teacher Name",
                students: 1,
                schedule: {
                    days: ["To be announced"],
                    time: "To be announced",
                    room: "Online"
                },
                description: "You have successfully joined this class.",
                status: "active",
                assignments: 0,
                announcements: [],
                studentsList: [{ id: Date.now(), name, email, status: "active", grade: null }]
            };
            
            classesData.push(newClass);
            
            // Refresh classes display
            setTimeout(() => {
                document.querySelector('a[data-section="classes"]').click();
                showToast('New class added to your list', 'info');
            }, 500);
        }, 1500);
    });
    
    // Auto-format class code
    codeInput.addEventListener('input', function() {
        this.value = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });
    
    // Focus on input
    setTimeout(() => {
        codeInput.focus();
    }, 100);
}

function openClassDetailsModal(classData) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="classDetailsModal">
            <div class="modal-content class-details-modal">
                <div class="modal-header">
                    <h2>${classData.name}</h2>
                    <button class="modal-close" id="closeClassDetailsModal">&times;</button>
                </div>
                <div class="modal-body class-details-content">
                    <div class="class-info-grid">
                        <div>
                            <h3>Class Information</h3>
                            <p><strong>Teacher:</strong> ${classData.teacher}</p>
                            <p><strong>Subject:</strong> ${classData.subject}</p>
                            <p><strong>Grade Level:</strong> ${classData.grade}</p>
                            <p><strong>Description:</strong> ${classData.description}</p>
                        </div>
                        <div>
                            <h3>Schedule</h3>
                            <p><strong>Days:</strong> ${classData.schedule.days.join(', ')}</p>
                            <p><strong>Time:</strong> ${classData.schedule.time}</p>
                            <p><strong>Room:</strong> ${classData.schedule.room}</p>
                            <p><strong>Status:</strong> <span class="class-status ${classData.status}">${classData.status.charAt(0).toUpperCase() + classData.status.slice(1)}</span></p>
                        </div>
                    </div>
                    
                    <div class="class-tabs">
                        <button class="class-tab active" data-tab="students">Students (${classData.studentsList.length})</button>
                        <button class="class-tab" data-tab="assignments">Assignments (${classData.assignments})</button>
                        <button class="class-tab" data-tab="announcements">Announcements (${classData.announcements.length})</button>
                    </div>
                    
                    <div class="class-tab-content active" id="studentsTab">
                        <div class="students-list">
                            ${classData.studentsList.map(student => `
                                <div class="student-item">
                                    <div class="student-avatar-small">
                                        <i class="fas fa-user"></i>
                                    </div>
                                    <div>
                                        <strong>${student.name}</strong>
                                        <p class="small-text">${student.email}</p>
                                    </div>
                                    <div class="student-status ${student.status}">
                                        ${student.status}
                                    </div>
                                    ${student.grade ? `<div class="student-grade">${student.grade}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="class-tab-content" id="assignmentsTab">
                        <div class="assignments-list">
                            ${getClassAssignments(classData.id).map(assignment => `
                                <div class="assignment-item">
                                    <div class="assignment-header">
                                        <strong>${assignment.title}</strong>
                                        <span class="assignment-status ${assignment.status}">${assignment.status}</span>
                                    </div>
                                    <p>${assignment.description.substring(0, 100)}...</p>
                                    <p><small>Due: ${new Date(assignment.dueDate).toLocaleDateString()}</small></p>
                                    <button class="btn btn-outline btn-small view-assignment-details" data-id="${assignment.id}">
                                        View Details
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="class-tab-content" id="announcementsTab">
                        <div class="class-announcements">
                            ${classData.announcements.length > 0 ? 
                                classData.announcements.map(announcement => `
                                    <div class="announcement-item">
                                        <div class="announcement-date">${announcement.date}</div>
                                        <h4>${announcement.title}</h4>
                                        <p>${announcement.content}</p>
                                    </div>
                                `).join('') :
                                '<p>No announcements yet.</p>'
                            }
                        </div>
                    </div>
                    
                    <div class="modal-actions" style="margin-top: 2rem;">
                        <button class="btn btn-teal" id="enterClassRoomBtn">
                            <i class="fas fa-door-open"></i> Enter Virtual Classroom
                        </button>
                        <button class="btn btn-outline" id="contactTeacherBtn">
                            <i class="fas fa-envelope"></i> Contact Teacher
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('classDetailsModal');
    const closeBtn = document.getElementById('closeClassDetailsModal');
    const tabs = modal.querySelectorAll('.class-tab');
    const tabContents = modal.querySelectorAll('.class-tab-content');
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Tab switching
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabName + 'Tab') {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Enter classroom button
    const enterBtn = modal.querySelector('#enterClassRoomBtn');
    if (enterBtn) {
        enterBtn.addEventListener('click', () => {
            showToast(`Entering ${classData.name} virtual classroom...`, 'info');
            closeModal();
        });
    }
    
    // Contact teacher button
    const contactBtn = modal.querySelector('#contactTeacherBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            showToast(`Opening email to ${classData.teacher}...`, 'info');
            closeModal();
        });
    }
    
    // View assignment details
    modal.querySelectorAll('.view-assignment-details').forEach(btn => {
        btn.addEventListener('click', function() {
            const assignmentId = this.getAttribute('data-id');
            const assignment = getAssignmentById(assignmentId);
            if (assignment) {
                closeModal();
                setTimeout(() => {
                    openAssignmentDetailsModal(assignment, true);
                }, 300);
            }
        });
    });
}

function getClassAssignments(classId) {
    return assignmentsData.teacher.filter(a => a.classId === classId);
}

function getAssignmentById(assignmentId) {
    return assignmentsData.teacher.find(a => a.id === assignmentId) || 
           assignmentsData.student.find(a => a.id === assignmentId);
}

function openClassAssignments(classId) {
    showToast('Opening class assignments...', 'info');
    document.querySelector('a[data-section="assignments"]').click();
}

function openClassSyllabus(classId) {
    const classData = getClassData(classId);
    if (classData) {
        showToast(`Opening syllabus for ${classData.name}...`, 'info');
        // In a real app, this would open the syllabus PDF
    }
}

function openClassProgress(classId) {
    const classData = getClassData(classId);
    if (classData) {
        showToast(`Opening progress report for ${classData.name}...`, 'info');
        // In a real app, this would show progress analytics
    }
}

// ===== ASSIGNMENTS FUNCTIONS =====
function initAssignments() {
    const createAssignmentBtn = document.getElementById('createAssignmentBtn');
    const viewMySubmissionsBtn = document.getElementById('viewMySubmissionsBtn');
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const teacherView = document.getElementById('teacherAssignmentsView');
    const studentView = document.getElementById('studentAssignmentsView');
    
    // Create Assignment Button
    if (createAssignmentBtn) {
        createAssignmentBtn.addEventListener('click', () => {
            openCreateAssignmentModal();
        });
    }
    
    // View My Submissions Button
    if (viewMySubmissionsBtn) {
        viewMySubmissionsBtn.addEventListener('click', () => {
            // Switch to student view
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            const studentBtn = document.querySelector('.toggle-btn[data-role="student"]');
            if (studentBtn) {
                studentBtn.classList.add('active');
                teacherView.classList.remove('show');
                studentView.classList.add('show');
            }
            showToast('Showing your submissions', 'info');
        });
    }
    
    // Role Toggle Buttons
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const role = button.getAttribute('data-role');
            
            // Update active button
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Show appropriate view
            if (role === 'teacher') {
                teacherView.classList.add('show');
                studentView.classList.remove('show');
                loadTeacherAssignments();
                showToast('Switched to Teacher View', 'info');
            } else {
                teacherView.classList.remove('show');
                studentView.classList.add('show');
                loadStudentAssignments();
                showToast('Switched to Student View', 'info');
            }
        });
    });
    
    // Initialize teacher view by default
    loadTeacherAssignments();
    
    // Initialize assignment card buttons
    initAssignmentCardButtons();
}

function loadTeacherAssignments() {
    const assignmentsList = document.querySelector('#teacherAssignmentsView .assignments-table');
    if (!assignmentsList) return;
    
    // Clear existing content except header
    const rows = assignmentsList.querySelectorAll('.table-row');
    rows.forEach(row => {
        if (!row.classList.contains('table-header')) {
            row.remove();
        }
    });
    
    // Add assignment rows
    assignmentsData.teacher.forEach(assignment => {
        const row = document.createElement('div');
        row.className = 'table-row';
        
        const submissionRate = Math.round((assignment.submissions / assignment.totalStudents) * 100);
        
        row.innerHTML = `
            <div class="table-cell">
                <strong>${assignment.title}</strong>
                <p class="assignment-description">${assignment.description.substring(0, 80)}...</p>
            </div>
            <div class="table-cell">${assignment.className}</div>
            <div class="table-cell">${new Date(assignment.dueDate).toLocaleDateString()}</div>
            <div class="table-cell">${assignment.submissions}/${assignment.totalStudents} (${submissionRate}%)</div>
            <div class="table-cell">
                <span class="status-badge ${assignment.status}">${assignment.status}</span>
            </div>
            <div class="table-cell">
                <button class="btn-action view-submissions" data-id="${assignment.id}">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action grade-assignment" data-id="${assignment.id}">
                    <i class="fas fa-check"></i>
                </button>
                <button class="btn-action edit-assignment" data-id="${assignment.id}">
                    <i class="fas fa-edit"></i>
                </button>
            </div>
        `;
        
        assignmentsList.appendChild(row);
    });
    
    // Add event listeners to new buttons
    initAssignmentCardButtons();
}

function loadStudentAssignments() {
    const assignmentsGrid = document.querySelector('#studentAssignmentsView .student-assignments-grid');
    if (!assignmentsGrid) return;
    
    // Clear existing content
    assignmentsGrid.innerHTML = '';
    
    // Add assignment cards
    assignmentsData.student.forEach(assignment => {
        const card = document.createElement('div');
        card.className = `student-assignment-card ${assignment.status}`;
        
        const classData = getClassData(assignment.classId);
        const classIcon = classData ? getClassIcon(classData.subject) : 'book';
        
        const now = new Date();
        const dueDate = new Date(assignment.dueDate);
        const daysLeft = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
        
        card.innerHTML = `
            <div class="assignment-header">
                <div class="assignment-icon ${classData ? classData.subject.toLowerCase() : 'default'}">
                    <i class="fas fa-${classIcon}"></i>
                </div>
                <div>
                    <h4>${assignment.title}</h4>
                    <p class="assignment-class">${assignment.className}</p>
                </div>
                <span class="assignment-status ${assignment.status}">
                    ${assignment.status === 'pending' ? `Due in ${daysLeft} days` : 
                      assignment.status === 'overdue' ? 'Overdue' : 
                      assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                </span>
            </div>
            <div class="assignment-content">
                <p class="assignment-description">${assignment.description}</p>
                <div class="assignment-details">
                    <div class="detail-item">
                        <i class="fas fa-calendar-alt"></i>
                        <span>Due: ${dueDate.toLocaleDateString()}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-file-alt"></i>
                        <span>${assignment.type.charAt(0).toUpperCase() + assignment.type.slice(1)}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-percentage"></i>
                        <span>${assignment.points} points</span>
                    </div>
                    ${assignment.submittedDate ? `
                    <div class="detail-item">
                        <i class="fas fa-check-circle"></i>
                        <span>Submitted: ${new Date(assignment.submittedDate).toLocaleDateString()}</span>
                    </div>
                    ` : ''}
                    ${assignment.grade ? `
                    <div class="detail-item">
                        <i class="fas fa-chart-line"></i>
                        <span>Grade: ${assignment.grade}/${assignment.points}</span>
                    </div>
                    ` : ''}
                </div>
            </div>
            <div class="assignment-actions">
                ${assignment.status === 'pending' || assignment.status === 'overdue' ? `
                <button class="btn btn-teal btn-small submit-assignment" data-id="${assignment.id}">
                    <i class="fas fa-upload"></i>
                    ${assignment.status === 'overdue' ? 'Submit Late' : 'Submit Work'}
                </button>
                ` : ''}
                ${assignment.status === 'submitted' && assignment.feedback ? `
                <button class="btn btn-blue btn-small view-feedback" data-id="${assignment.id}">
                    <i class="fas fa-comment"></i>
                    View Feedback
                    </button>
                ` : ''}
                <button class="btn btn-outline btn-small view-assignment-details" data-id="${assignment.id}">
                    <i class="fas fa-info-circle"></i>
                    Details
                </button>
            </div>
        `;
        
        assignmentsGrid.appendChild(card);
    });
    
    // Add event listeners to new buttons
    initAssignmentCardButtons();
}

function getClassIcon(subject) {
    const iconMap = {
        'Algebra': 'calculator',
        'Mathematics': 'calculator',
        'Physics': 'flask',
        'Science': 'flask',
        'English': 'book',
        'Literature': 'book',
        'Programming': 'laptop-code',
        'Computer Science': 'laptop-code'
    };
    return iconMap[subject] || 'book';
}

function initAssignmentCardButtons() {
    // Teacher View Buttons
    document.querySelectorAll('.view-submissions').forEach(button => {
        button.addEventListener('click', function() {
            const assignmentId = this.getAttribute('data-id');
            const assignment = getAssignmentById(assignmentId);
            if (assignment) {
                openAssignmentSubmissions(assignment);
            }
        });
    });
    
    document.querySelectorAll('.grade-assignment').forEach(button => {
        button.addEventListener('click', function() {
            const assignmentId = this.getAttribute('data-id');
            const assignment = getAssignmentById(assignmentId);
            if (assignment) {
                openGradingInterface(assignment);
            }
        });
    });
    
    document.querySelectorAll('.edit-assignment').forEach(button => {
        button.addEventListener('click', function() {
            const assignmentId = this.getAttribute('data-id');
            const assignment = getAssignmentById(assignmentId);
            if (assignment) {
                openEditAssignmentModal(assignment);
            }
        });
    });
    
    // Student View Buttons
    document.querySelectorAll('.submit-assignment').forEach(button => {
        button.addEventListener('click', function() {
            const assignmentId = this.getAttribute('data-id');
            const assignment = assignmentsData.student.find(a => a.id === assignmentId);
            if (assignment) {
                openSubmitAssignmentModal(assignment);
            }
        });
    });
    
    document.querySelectorAll('.view-feedback').forEach(button => {
        button.addEventListener('click', function() {
            const assignmentId = this.getAttribute('data-id');
            const assignment = assignmentsData.student.find(a => a.id === assignmentId);
            if (assignment && assignment.feedback) {
                showFeedbackModal(assignment);
            }
        });
    });
    
    document.querySelectorAll('.view-assignment-details').forEach(button => {
        button.addEventListener('click', function() {
            const assignmentId = this.getAttribute('data-id');
            const assignment = getAssignmentById(assignmentId);
            if (assignment) {
                openAssignmentDetailsModal(assignment);
            }
        });
    });
}

function openCreateAssignmentModal() {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="createAssignmentModal">
            <div class="modal-content" style="max-width: 800px;">
                <div class="modal-header">
                    <h2>Create New Assignment</h2>
                    <button class="modal-close" id="closeCreateAssignmentModal">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="assignmentForm" class="assignment-form">
                        <div class="form-group">
                            <label for="assignmentTitleModal">Assignment Title *</label>
                            <input type="text" id="assignmentTitleModal" placeholder="Enter assignment title" required>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label for="assignmentClassModal">Class *</label>
                                <select id="assignmentClassModal" required>
                                    <option value="">Select a class</option>
                                    ${classesData.filter(c => c.status === 'active').map(c => `
                                        <option value="${c.id}">${c.name}</option>
                                    `).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="assignmentTypeModal">Type *</label>
                                <select id="assignmentTypeModal" required>
                                    <option value="">Select type</option>
                                    <option value="quiz">Quiz</option>
                                    <option value="homework">Homework</option>
                                    <option value="essay">Essay</option>
                                    <option value="lab">Lab Report</option>
                                    <option value="project">Project</option>
                                    <option value="presentation">Presentation</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label for="assignmentDueDateModal">Due Date *</label>
                                <input type="date" id="assignmentDueDateModal" required>
                            </div>
                            <div class="form-group">
                                <label for="assignmentPointsModal">Points Possible *</label>
                                <input type="number" id="assignmentPointsModal" min="1" max="1000" value="100" required>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="assignmentDescriptionModal">Description *</label>
                            <textarea id="assignmentDescriptionModal" rows="4" placeholder="Describe the assignment..." required></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="assignmentInstructionsModal">Instructions</label>
                            <textarea id="assignmentInstructionsModal" rows="3" placeholder="Provide specific instructions..."></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label>Attachments</label>
                            <div class="file-upload">
                                <input type="file" id="assignmentFilesModal" multiple>
                                <label for="assignmentFilesModal" class="file-upload-label">
                                    <i class="fas fa-upload"></i>
                                    Choose Files
                                </label>
                                <div class="file-list" id="fileListModal"></div>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="checkbox-container">
                                <input type="checkbox" id="allowLateSubmission" checked>
                                <span class="checkmark"></span>
                                Allow late submissions
                            </label>
                            <label class="checkbox-container">
                                <input type="checkbox" id="requireOriginalityCheck" checked>
                                <span class="checkmark"></span>
                                Require originality check
                            </label>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn btn-outline" id="cancelAssignmentBtn">Cancel</button>
                            <button type="submit" class="btn btn-teal">Create Assignment</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('createAssignmentModal');
    const closeBtn = document.getElementById('closeCreateAssignmentModal');
    const cancelBtn = document.getElementById('cancelAssignmentBtn');
    const form = document.getElementById('assignmentForm');
    const filesInput = document.getElementById('assignmentFilesModal');
    const fileList = document.getElementById('fileListModal');
    
    // Set minimum date to today
    const dueDateInput = document.getElementById('assignmentDueDateModal');
    const today = new Date().toISOString().split('T')[0];
    dueDateInput.min = today;
    dueDateInput.value = today;
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // File upload handling
    if (filesInput && fileList) {
        filesInput.addEventListener('change', function() {
            fileList.innerHTML = '';
            Array.from(this.files).forEach((file, index) => {
                const fileItem = document.createElement('div');
                fileItem.className = 'attachment-item';
                fileItem.innerHTML = `
                    <div class="attachment-info">
                        <i class="fas fa-file"></i>
                        <span>${file.name}</span>
                        <span class="attachment-size">(${formatFileSize(file.size)})</span>
                    </div>
                    <button class="btn-action remove-file" data-index="${index}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                fileList.appendChild(fileItem);
            });
            
            // Add remove file functionality
            document.querySelectorAll('.remove-file').forEach(button => {
                button.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    const dt = new DataTransfer();
                    const files = filesInput.files;
                    
                    for (let i = 0; i < files.length; i++) {
                        if (i !== index) {
                            dt.items.add(files[i]);
                        }
                    }
                    
                    filesInput.files = dt.files;
                    this.closest('.attachment-item').remove();
                });
            });
        });
    }
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('assignmentTitleModal').value;
        const classId = document.getElementById('assignmentClassModal').value;
        const className = document.getElementById('assignmentClassModal').selectedOptions[0].text;
        const type = document.getElementById('assignmentTypeModal').value;
        const dueDate = document.getElementById('assignmentDueDateModal').value;
        const points = document.getElementById('assignmentPointsModal').value;
        const description = document.getElementById('assignmentDescriptionModal').value;
        
        if (!title || !classId || !type || !dueDate || !points || !description) {
            showToast('Please fill in all required fields', 'error');
            return;
        }
        
        // Create new assignment
        const newAssignment = {
            id: `assign${Date.now()}`,
            title,
            description,
            classId,
            className,
            dueDate,
            points: parseInt(points),
            type,
            submissions: 0,
            totalStudents: classesData.find(c => c.id === classId)?.students || 0,
            status: 'active',
            attachments: Array.from(filesInput.files).map(f => f.name),
            submissionsList: []
        };
        
        // Add to teacher assignments
        assignmentsData.teacher.push(newAssignment);
        
        // Add to student assignments for each student in the class
        const classData = classesData.find(c => c.id === classId);
        if (classData && classData.studentsList.length > 0) {
            classData.studentsList.forEach(student => {
                if (student.status === 'active') {
                    assignmentsData.student.push({
                        ...newAssignment,
                        submittedDate: null,
                        grade: null,
                        status: 'pending',
                        attachments: [],
                        feedback: null
                    });
                }
            });
        }
        
        // Update class assignment count
        const classToUpdate = classesData.find(c => c.id === classId);
        if (classToUpdate) {
            classToUpdate.assignments += 1;
        }
        
        showToast(`Assignment "${title}" created successfully!`, 'success');
        closeModal();
        
        // Refresh assignments view
        setTimeout(() => {
            loadTeacherAssignments();
            loadStudentAssignments();
        }, 500);
    });
}

function openAssignmentSubmissions(assignment) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="submissionsModal">
            <div class="modal-content" style="max-width: 900px;">
                <div class="modal-header">
                    <h2>Submissions: ${assignment.title}</h2>
                    <button class="modal-close" id="closeSubmissionsModal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="submissions-stats">
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-users"></i>
                            </div>
                            <div class="stat-info">
                                <h4>${assignment.totalStudents}</h4>
                                <p>Total Students</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <div class="stat-info">
                                <h4>${assignment.submissions}</h4>
                                <p>Submitted</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div class="stat-info">
                                <h4>${assignment.totalStudents - assignment.submissions}</h4>
                                <p>Pending</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-percentage"></i>
                            </div>
                            <div class="stat-info">
                                <h4>${Math.round((assignment.submissions / assignment.totalStudents) * 100)}%</h4>
                                <p>Submission Rate</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="submissions-list">
                        <h3>Student Submissions</h3>
                        ${assignment.submissionsList.length > 0 ? 
                            assignment.submissionsList.map(submission => `
                                <div class="submission-item-detailed">
                                    <div class="submission-header">
                                        <div>
                                            <h4>${submission.name}</h4>
                                            <p>${submission.submitted ? 
                                                `Submitted: ${new Date(submission.date).toLocaleDateString()}` : 
                                                'Not submitted'}</p>
                                        </div>
                                        ${submission.grade ? `
                                        <div class="submission-grade ${getGradeClass(submission.grade)}">
                                            ${submission.grade}/${assignment.points}
                                        </div>
                                        ` : ''}
                                    </div>
                                    
                                    ${submission.submitted ? `
                                    <div class="submission-content">
                                        <p><strong>Submitted files:</strong> 1 document</p>
                                        <button class="btn btn-outline btn-small view-submitted-work" data-id="${submission.studentId}">
                                            <i class="fas fa-eye"></i> View Work
                                        </button>
                                    </div>
                                    
                                    ${submission.feedback ? `
                                    <div class="submission-feedback">
                                        <div class="feedback-header">
                                            <strong>Teacher Feedback:</strong>
                                            <span class="feedback-date">${new Date().toLocaleDateString()}</span>
                                        </div>
                                        <p>${submission.feedback}</p>
                                    </div>
                                    ` : ''}
                                    ` : `
                                    <div class="submission-content">
                                        <p class="text-muted">Waiting for submission...</p>
                                        <button class="btn btn-outline btn-small send-reminder" data-id="${submission.studentId}">
                                            <i class="fas fa-bell"></i> Send Reminder
                                        </button>
                                    </div>
                                    `}
                                    
                                    <div class="submission-actions">
                                        ${submission.submitted && !submission.grade ? `
                                        <button class="btn btn-teal btn-small grade-submission" data-id="${submission.studentId}">
                                            <i class="fas fa-check"></i> Grade Now
                                        </button>
                                        ` : ''}
                                        ${submission.submitted && submission.grade ? `
                                        <button class="btn btn-outline btn-small edit-grade" data-id="${submission.studentId}">
                                            <i class="fas fa-edit"></i> Edit Grade
                                        </button>
                                        ` : ''}
                                        <button class="btn btn-outline btn-small message-student" data-id="${submission.studentId}">
                                            <i class="fas fa-envelope"></i> Message
                                        </button>
                                    </div>
                                </div>
                            `).join('') :
                            '<p>No submissions yet.</p>'
                        }
                    </div>
                    
                    <div class="modal-actions" style="margin-top: 2rem;">
                        <button class="btn btn-teal" id="downloadAllSubmissionsBtn">
                            <i class="fas fa-download"></i> Download All
                        </button>
                        <button class="btn btn-outline" id="sendRemindersBtn">
                            <i class="fas fa-bell"></i> Send Reminders to All
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('submissionsModal');
    const closeBtn = document.getElementById('closeSubmissionsModal');
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Download all submissions
    const downloadBtn = modal.querySelector('#downloadAllSubmissionsBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            showToast('Downloading all submissions as ZIP file...', 'info');
        });
    }
    
    // Send reminders
    const remindersBtn = modal.querySelector('#sendRemindersBtn');
    if (remindersBtn) {
        remindersBtn.addEventListener('click', () => {
            const pendingCount = assignment.totalStudents - assignment.submissions;
            showToast(`Sending reminders to ${pendingCount} students...`, 'info');
        });
    }
    
    // Grade submission buttons
    modal.querySelectorAll('.grade-submission').forEach(btn => {
        btn.addEventListener('click', function() {
            const studentId = this.getAttribute('data-id');
            const studentName = assignment.submissionsList.find(s => s.studentId == studentId)?.name;
            if (studentName) {
                closeModal();
                setTimeout(() => {
                    openGradingInterface(assignment, studentId);
                }, 300);
            }
        });
    });
}

function openGradingInterface(assignment, studentId = null) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="gradingModal">
            <div class="modal-content" style="max-width: 900px;">
                <div class="modal-header">
                    <h2>Grade: ${assignment.title}</h2>
                    <button class="modal-close" id="closeGradingModal">&times;</button>
                </div>
                <div class="modal-body grading-interface">
                    ${studentId ? `
                    <div class="grading-student-info">
                        <h3>Grading for: ${assignment.submissionsList.find(s => s.studentId == studentId)?.name || 'Student'}</h3>
                    </div>
                    ` : ''}
                    
                    <div class="rubric-container">
                        <h3>Grading Rubric</h3>
                        <div class="rubric-item">
                            <div class="rubric-criteria">
                                <strong>Completeness</strong>
                                <p>All questions answered, all parts completed</p>
                            </div>
                            <div class="rubric-points">
                                <input type="number" id="completenessScore" min="0" max="30" value="25">
                                <span>/30</span>
                            </div>
                        </div>
                        <div class="rubric-item">
                            <div class="rubric-criteria">
                                <strong>Accuracy</strong>
                                <p>Correct answers, proper calculations</p>
                            </div>
                            <div class="rubric-points">
                                <input type="number" id="accuracyScore" min="0" max="40" value="35">
                                <span>/40</span>
                            </div>
                        </div>
                        <div class="rubric-item">
                            <div class="rubric-criteria">
                                <strong>Presentation</strong>
                                <p>Organization, clarity, formatting</p>
                            </div>
                            <div class="rubric-points">
                                <input type="number" id="presentationScore" min="0" max="20" value="18">
                                <span>/20</span>
                            </div>
                        </div>
                        <div class="rubric-item">
                            <div class="rubric-criteria">
                                <strong>Timeliness</strong>
                                <p>Submitted on time</p>
                            </div>
                            <div class="rubric-points">
                                <input type="number" id="timelinessScore" min="0" max="10" value="10">
                                <span>/10</span>
                            </div>
                        </div>
                        <div class="rubric-total">
                            Total Score: <span id="totalScore">88</span>/100
                        </div>
                    </div>
                    
                    <div class="form-group" style="margin-top: 2rem;">
                        <label for="gradeFeedback">Feedback</label>
                        <textarea id="gradeFeedback" rows="4" placeholder="Provide constructive feedback..."></textarea>
                    </div>
                    
                    <div class="form-actions">
                        <button type="button" class="btn btn-outline" id="cancelGradingBtn">Cancel</button>
                        <button type="button" class="btn btn-teal" id="submitGradeBtn">Submit Grade</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('gradingModal');
    const closeBtn = document.getElementById('closeGradingModal');
    const cancelBtn = document.getElementById('cancelGradingBtn');
    const submitBtn = document.getElementById('submitGradeBtn');
    const scoreInputs = modal.querySelectorAll('input[type="number"]');
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Update total score
    function updateTotalScore() {
        let total = 0;
        scoreInputs.forEach(input => {
            total += parseInt(input.value) || 0;
        });
        document.getElementById('totalScore').textContent = total;
    }
    
    scoreInputs.forEach(input => {
        input.addEventListener('input', updateTotalScore);
        input.addEventListener('change', function() {
            const max = parseInt(this.max);
            const min = parseInt(this.min);
            let value = parseInt(this.value) || 0;
            
            if (value > max) this.value = max;
            if (value < min) this.value = min;
            
            updateTotalScore();
        });
        });
    
    // Submit grade
    submitBtn.addEventListener('click', () => {
        const totalScore = parseInt(document.getElementById('totalScore').textContent);
        const feedback = document.getElementById('gradeFeedback').value;
        
        if (studentId) {
            // Update specific student's grade
            const submission = assignment.submissionsList.find(s => s.studentId == studentId);
            if (submission) {
                submission.grade = totalScore;
                submission.feedback = feedback;
                
                // Update student assignment grade
                const studentAssignment = assignmentsData.student.find(a => 
                    a.id === assignment.id && 
                    assignmentsData.student.indexOf(a) === assignmentsData.student.findIndex(sa => sa.id === assignment.id)
                );
                if (studentAssignment) {
                    studentAssignment.grade = totalScore;
                    studentAssignment.feedback = feedback;
                }
                
                showToast(`Grade ${totalScore}/${assignment.points} submitted for student`, 'success');
            }
        } else {
            showToast(`Grade ${totalScore}/${assignment.points} calculated`, 'info');
        }
        
        closeModal();
        
        // Refresh views
        setTimeout(() => {
            loadTeacherAssignments();
            loadStudentAssignments();
        }, 500);
    });
    
    // Initial calculation
    updateTotalScore();
}

function openSubmitAssignmentModal(assignment) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="submitAssignmentModal">
            <div class="modal-content assignment-details-modal">
                <div class="modal-header">
                    <h2>Submit: ${assignment.title}</h2>
                    <button class="modal-close" id="closeSubmitAssignmentModal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="assignment-header-modal">
                        <div>
                            <h3>${assignment.className}</h3>
                            <p>Due: ${new Date(assignment.dueDate).toLocaleDateString()} • ${assignment.points} points</p>
                        </div>
                        <div class="assignment-meta">
                            <span class="assignment-type">${assignment.type}</span>
                            <span class="assignment-status ${assignment.status}">${assignment.status}</span>
                        </div>
                    </div>
                    
                    <div class="assignment-content-modal">
                        <h4>Description</h4>
                        <p>${assignment.description}</p>
                        
                        <h4 style="margin-top: 1.5rem;">Instructions</h4>
                        <p>Submit your completed work as a single PDF or Word document. Make sure to include your name and student ID.</p>
                    </div>
                    
                    <form id="submitAssignmentForm" class="submission-form-modal">
                        <div class="form-group">
                            <label for="submissionText">Your Response</label>
                            <textarea id="submissionText" rows="6" placeholder="Type your answer or paste your work here..."></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="submissionFiles">Upload Files</label>
                            <div class="file-upload-area" id="fileUploadAreaModal">
                                <i class="fas fa-cloud-upload-alt"></i>
                                <p>Drag and drop files here or click to browse</p>
                                <p class="small-text">Maximum file size: 100MB each</p>
                                <input type="file" id="submissionFiles" multiple>
                            </div>
                            <div class="file-list" id="submissionFileList"></div>
                        </div>
                        
                        <div class="form-group">
                            <label class="checkbox-container">
                                <input type="checkbox" id="confirmOriginality" required>
                                <span class="checkmark"></span>
                                I confirm this is my original work
                            </label>
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="btn btn-outline" id="cancelSubmissionBtn">Cancel</button>
                            <button type="submit" class="btn btn-teal">Submit Assignment</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('submitAssignmentModal');
    const closeBtn = document.getElementById('closeSubmitAssignmentModal');
    const cancelBtn = document.getElementById('cancelSubmissionBtn');
    const form = document.getElementById('submitAssignmentForm');
    const fileArea = document.getElementById('fileUploadAreaModal');
    const filesInput = document.getElementById('submissionFiles');
    const fileList = document.getElementById('submissionFileList');
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // File upload handling
    if (fileArea && filesInput) {
        fileArea.addEventListener('click', () => {
            filesInput.click();
        });
        
        fileArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileArea.style.borderColor = 'var(--primary-teal)';
            fileArea.style.backgroundColor = 'var(--primary-teal-light)';
        });
        
        fileArea.addEventListener('dragleave', () => {
            fileArea.style.borderColor = '';
            fileArea.style.backgroundColor = '';
        });
        
        fileArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileArea.style.borderColor = '';
            fileArea.style.backgroundColor = '';
            
            if (e.dataTransfer.files.length) {
                filesInput.files = e.dataTransfer.files;
                updateFileList();
            }
        });
        
        filesInput.addEventListener('change', updateFileList);
        
        function updateFileList() {
            fileList.innerHTML = '';
            Array.from(filesInput.files).forEach((file, index) => {
                const fileItem = document.createElement('div');
                fileItem.className = 'attachment-item';
                fileItem.innerHTML = `
                    <div class="attachment-info">
                        <i class="fas fa-file"></i>
                        <span>${file.name}</span>
                        <span class="attachment-size">(${formatFileSize(file.size)})</span>
                    </div>
                    <button class="btn-action remove-submission-file" data-index="${index}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                fileList.appendChild(fileItem);
            });
            
            // Add remove file functionality
            document.querySelectorAll('.remove-submission-file').forEach(button => {
                button.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    const dt = new DataTransfer();
                    const files = filesInput.files;
                    
                    for (let i = 0; i < files.length; i++) {
                        if (i !== index) {
                            dt.items.add(files[i]);
                        }
                    }
                    
                    filesInput.files = dt.files;
                    this.closest('.attachment-item').remove();
                });
            });
        }
    }
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!document.getElementById('confirmOriginality').checked) {
            showToast('Please confirm this is your original work', 'error');
            return;
        }
        
        // Update assignment status
        const assignmentToUpdate = assignmentsData.student.find(a => a.id === assignment.id);
        if (assignmentToUpdate) {
            assignmentToUpdate.status = 'submitted';
            assignmentToUpdate.submittedDate = new Date().toISOString().split('T')[0];
            assignmentToUpdate.attachments = Array.from(filesInput.files).map(f => f.name);
            
            // Update teacher's submission count
            const teacherAssignment = assignmentsData.teacher.find(a => a.id === assignment.id);
            if (teacherAssignment) {
                teacherAssignment.submissions += 1;
                teacherAssignment.submissionsList.push({
                    studentId: 1, // In real app, this would be the actual student ID
                    name: "You",
                    submitted: true,
                    date: assignmentToUpdate.submittedDate,
                    grade: null,
                    feedback: null
                });
            }
            
            showToast(`Assignment "${assignment.title}" submitted successfully!`, 'success');
            closeModal();
            
            // Refresh views
            setTimeout(() => {
                loadTeacherAssignments();
                loadStudentAssignments();
            }, 500);
        }
    });
}

function openAssignmentDetailsModal(assignment, isTeacherView = false) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="assignmentDetailsModal">
            <div class="modal-content assignment-details-modal">
                <div class="modal-header">
                    <h2>${assignment.title}</h2>
                    <button class="modal-close" id="closeAssignmentDetailsModal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="assignment-header-modal">
                        <div>
                            <h3>${assignment.className || assignment.class}</h3>
                            <p>Due: ${new Date(assignment.dueDate).toLocaleDateString()} • ${assignment.points} points</p>
                        </div>
                        <div class="assignment-meta">
                            <span class="assignment-type">${assignment.type}</span>
                            <span class="assignment-status ${assignment.status || 'active'}">${assignment.status || 'Active'}</span>
                        </div>
                    </div>
                    
                    <div class="assignment-content-modal">
                        <h4>Description</h4>
                        <p>${assignment.description}</p>
                        
                        ${assignment.instructions ? `
                        <h4 style="margin-top: 1.5rem;">Instructions</h4>
                        <p>${assignment.instructions}</p>
                        ` : ''}
                        
                        ${assignment.attachments && assignment.attachments.length > 0 ? `
                        <h4 style="margin-top: 1.5rem;">Attachments</h4>
                        <div class="attachments-list">
                            ${assignment.attachments.map(file => `
                                <div class="attachment-item">
                                    <div class="attachment-info">
                                        <i class="fas fa-file"></i>
                                        <span>${file}</span>
                                    </div>
                                    <button class="btn btn-outline btn-small download-attachment">
                                        <i class="fas fa-download"></i> Download
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                        ` : ''}
                        
                        ${assignment.grade !== undefined && assignment.grade !== null ? `
                        <div class="grade-display" style="margin-top: 2rem; padding: 1.5rem; background-color: var(--primary-teal-light); border-radius: var(--radius-lg);">
                            <h4>Your Grade</h4>
                            <div style="display: flex; align-items: center; gap: 1rem; margin-top: 0.5rem;">
                                <div style="font-size: 2.5rem; font-weight: 700; color: var(--primary-teal);">
                                    ${assignment.grade}/${assignment.points}
                                </div>
                                <div style="font-size: 1.5rem; color: var(--neutral-gray-dark);">
                                    (${Math.round((assignment.grade / assignment.points) * 100)}%)
                                </div>
                            </div>
                            ${assignment.feedback ? `
                            <div style="margin-top: 1rem;">
                                <h5>Feedback:</h5>
                                <p>${assignment.feedback}</p>
                            </div>
                            ` : ''}
                        </div>
                        ` : ''}
                    </div>
                    
                    ${!isTeacherView && (!assignment.status || assignment.status === 'pending' || assignment.status === 'overdue') ? `
                    <div class="modal-actions" style="margin-top: 2rem;">
                        <button class="btn btn-teal" id="submitNowBtn">
                            <i class="fas fa-upload"></i> Submit Now
                        </button>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('assignmentDetailsModal');
    const closeBtn = document.getElementById('closeAssignmentDetailsModal');
    const submitBtn = modal.querySelector('#submitNowBtn');
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Submit now button
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            closeModal();
            setTimeout(() => {
                openSubmitAssignmentModal(assignment);
            }, 300);
        });
    }
    
    // Download attachment buttons
    modal.querySelectorAll('.download-attachment').forEach(btn => {
        btn.addEventListener('click', function() {
            const fileName = this.closest('.attachment-item').querySelector('span').textContent;
            showToast(`Downloading ${fileName}...`, 'info');
        });
    });
}

function showFeedbackModal(assignment) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="feedbackModal">
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h2>Feedback: ${assignment.title}</h2>
                    <button class="modal-close" id="closeFeedbackModal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="grade-summary">
                        <div style="text-align: center; margin-bottom: 2rem;">
                            <div style="font-size: 3rem; font-weight: 700; color: var(--primary-teal);">
                                ${assignment.grade}/${assignment.points}
                            </div>
                            <div style="font-size: 1.25rem; color: var(--neutral-gray-dark); margin-top: 0.5rem;">
                                ${Math.round((assignment.grade / assignment.points) * 100)}%
                            </div>
                        </div>
                    </div>
                    
                    <div class="feedback-content">
                        <h3>Teacher's Feedback</h3>
                        <div style="background-color: var(--primary-teal-light); padding: 1.5rem; border-radius: var(--radius-lg); margin-top: 1rem;">
                            <p>${assignment.feedback}</p>
                        </div>
                    </div>
                    
                    <div class="modal-actions" style="margin-top: 2rem;">
                        <button class="btn btn-teal" id="acknowledgeFeedbackBtn">
                            <i class="fas fa-check"></i> Acknowledge
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('feedbackModal');
    const closeBtn = document.getElementById('closeFeedbackModal');
    const acknowledgeBtn = modal.querySelector('#acknowledgeFeedbackBtn');
    
    // Show modal
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close modal
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
    
    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Acknowledge button
    if (acknowledgeBtn) {
        acknowledgeBtn.addEventListener('click', () => {
            showToast('Feedback acknowledged', 'success');
            closeModal();
        });
    }
}

function openEditAssignmentModal(assignment) {
    // Similar to create assignment modal, but pre-filled with assignment data
    showToast('Edit assignment feature coming soon!', 'info');
}

function getGradeClass(grade) {
    const percentage = (grade / 100) * 100;
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';
}

// ===== HELPER FUNCTIONS =====
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function initNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const sidebar = document.getElementById('sidebar');
    const navLinks = document.querySelectorAll('.nav-link');
    const userDropdownToggle = document.getElementById('userDropdownToggle');
    const userDropdownMenu = document.getElementById('userDropdownMenu');
    const logoutButtons = document.querySelectorAll('#logoutBtn, #dropdownLogout');

    // Mobile sidebar toggle
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            mobileToggle.innerHTML = sidebar.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Scroll to section
            const targetSection = document.getElementById(section);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Close sidebar on mobile
            if (window.innerWidth <= 992) {
                sidebar.classList.remove('active');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
            
            showToast(`Navigated to ${link.querySelector('span').textContent}`, 'info');
        });
    });

    // User dropdown
    if (userDropdownToggle && userDropdownMenu) {
        userDropdownToggle.addEventListener('click', () => {
            userDropdownMenu.classList.toggle('show');
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (userDropdownToggle && userDropdownMenu && !userDropdownToggle.contains(e.target) && !userDropdownMenu.contains(e.target)) {
            userDropdownMenu.classList.remove('show');
        }
        
        // Close sidebar when clicking outside on mobile
        if (window.innerWidth <= 992 && 
            sidebar && sidebar.classList.contains('active') &&
            !sidebar.contains(e.target) &&
            !mobileToggle.contains(e.target)) {
            sidebar.classList.remove('active');
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
        
        // Close search results when clicking outside
        const searchResults = document.getElementById('searchResults');
        const searchInput = document.getElementById('globalSearch');
        if (searchResults && searchInput && 
            !searchResults.contains(e.target) && 
            !searchInput.contains(e.target)) {
            searchResults.classList.remove('show');
        }
    });

    // Logout functionality
    logoutButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                showToast('Logging out...', 'info');
                // Reset login button
                const loginBtn = document.getElementById('loginBtn');
                if (loginBtn) {
                    loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i><span>Login</span>';
                    loginBtn.style.backgroundColor = 'var(--primary-teal)';
                    loginBtn.style.borderColor = 'var(--primary-teal)';
                }
                setTimeout(() => {
                    window.location.reload();
                }, 1500);
            }
        });
    });
}

function initButtons() {
    // Dashboard card buttons
    const enterTeacherConsole = document.getElementById('enterTeacherConsole');
    const viewStudentHub = document.getElementById('viewStudentHub');
    const browseLibrary = document.getElementById('browseLibrary');
    
    if (enterTeacherConsole) {
        enterTeacherConsole.addEventListener('click', () => {
            showToast('Opening Teacher Console...', 'info');
            document.querySelector('a[data-section="teacherHub"]').click();
        });
    }
    
    if (viewStudentHub) {
        viewStudentHub.addEventListener('click', () => {
            showToast('Opening Student Hub...', 'info');
            document.querySelector('a[data-section="studentHub"]').click();
        });
    }
    
    if (browseLibrary) {
        browseLibrary.addEventListener('click', () => {
            showToast('Opening E-Library...', 'info');
            document.querySelector('a[data-section="books"]').click();
        });
    }
    
    // Book buttons
    const notifyPhysicsBtn = document.getElementById('notifyPhysicsBtn');
    if (notifyPhysicsBtn) {
        notifyPhysicsBtn.addEventListener('click', () => {
            showToast('We\'ll notify you when Physics Fundamentals is available!', 'success');
        });
    }
}

function initModals() {
    const loginModal = document.getElementById('loginModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const signupLink = document.getElementById('signupLink');
    const loginBtn = document.getElementById('loginBtn');

    // Login button event listener
    if (loginBtn && loginModal) {
        loginBtn.addEventListener('click', () => {
            loginModal.classList.add('show');
            showToast('Opening login panel...', 'info');
        });
    }

    // Toggle password visibility
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePassword.classList.toggle('fa-eye');
            togglePassword.classList.toggle('fa-eye-slash');
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (loginModal && e.target === loginModal) {
            loginModal.classList.remove('show');
        }
    });

    // Close button
    if (closeLoginModal) {
        closeLoginModal.addEventListener('click', () => {
            loginModal.classList.remove('show');
        });
    }

    // Form submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            loginModal.classList.remove('show');
            showToast('Successfully logged in!', 'success');
            // Update login button to show logged in state
            if (loginBtn) {
                loginBtn.innerHTML = '<i class="fas fa-user-check"></i><span>My Account</span>';
                loginBtn.style.backgroundColor = 'var(--secondary-green)';
                loginBtn.style.borderColor = 'var(--secondary-green)';
            }
        });
    }

    // Signup link
    if (signupLink) {
        signupLink.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Opening signup form...', 'info');
        });
    }

    // Social login buttons
    document.querySelectorAll('.btn-social').forEach(button => {
        button.addEventListener('click', () => {
            const provider = button.textContent.trim();
            showToast(`Connecting with ${provider}...`, 'info');
            // Auto-update login button after social login
            setTimeout(() => {
                if (loginBtn) {
                    loginBtn.innerHTML = '<i class="fas fa-user-check"></i><span>My Account</span>';
                    loginBtn.style.backgroundColor = 'var(--secondary-green)';
                    loginBtn.style.borderColor = 'var(--secondary-green)';
                    showToast('Successfully logged in with ' + provider, 'success');
                }
            }, 1000);
        });
    });
}

function initToast() {
    const toast = document.getElementById('successToast');
    if (!toast) return;
    
    const toastClose = toast.querySelector('.toast-close');

    // Close toast
    if (toastClose) {
        toastClose.addEventListener('click', () => {
            hideToast();
        });
    }
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('successToast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) return;
    
    // Update message
    toastMessage.textContent = message;
    
    // Update type
    toast.className = `toast toast-${type} show`;
    
    // Show toast
    toast.classList.add('show');
    
    // Auto-hide after 5 seconds
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(hideToast, 5000);
}

function hideToast() {
    const toast = document.getElementById('successToast');
    if (toast) {
        toast.classList.remove('show');
    }
}

function initSearch() {
    const globalSearch = document.getElementById('globalSearch');
    const searchContainer = document.querySelector('.search-container');
    const searchResults = document.getElementById('searchResults');

    if (!globalSearch || !searchContainer || !searchResults) return;

    // Focus and blur effects
    globalSearch.addEventListener('focus', () => {
        searchContainer.style.boxShadow = '0 0 0 3px rgba(0, 178, 169, 0.1)';
    });

    globalSearch.addEventListener('blur', () => {
        searchContainer.style.boxShadow = 'none';
    });

    // Search input handler
    globalSearch.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const searchTerm = e.target.value.trim();
        
        if (searchTerm.length === 0) {
            searchResults.classList.remove('show');
            return;
        }
        
        searchTimeout = setTimeout(() => {
            performSearch(searchTerm);
        }, 300);
    });

    // Search on Enter key
    globalSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const searchTerm = globalSearch.value.trim();
            if (searchTerm) {
                performSearch(searchTerm);
                showToast(`Searching for "${searchTerm}"...`, 'info');
            }
        }
    });
}

function performSearch(searchTerm) {
    const searchResults = document.getElementById('searchResults');
    if (!searchResults) return;
    
    const searchTermLower = searchTerm.toLowerCase();
    
    // Filter search data
    const results = searchData.filter(item => 
        item.title.toLowerCase().includes(searchTermLower) ||
        item.description.toLowerCase().includes(searchTermLower) ||
        item.category.toLowerCase().includes(searchTermLower) ||
        item.type.toLowerCase().includes(searchTermLower)
    );
    
    // Display results
    if (results.length > 0) {
        let resultsHTML = '';
        
        results.forEach(item => {
            resultsHTML += `
                <div class="search-result-item" data-id="${item.id}" data-section="${item.section}">
                    <div class="search-result-header">
                        <div class="search-result-icon ${item.icon}">
                            <i class="fas fa-${getIconForType(item.type)}"></i>
                        </div>
                        <div class="search-result-title">${highlightText(item.title, searchTerm)}</div>
                    </div>
                    <div class="search-result-description">${highlightText(item.description, searchTerm)}</div>
                    <div class="search-result-meta">
                        <span>${item.category}</span>
                        <span>${getTypeLabel(item.type)}</span>
                    </div>
                </div>
            `;
        });
        
        searchResults.innerHTML = resultsHTML;
        searchResults.classList.add('show');
        
        // Add click handlers to search results
        document.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', function() {
                const section = this.getAttribute('data-section');
                const resultId = this.getAttribute('data-id');
                navigateToSearchResult(section, resultId);
            });
        });
    } else {
        searchResults.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                <p>No results found for "${searchTerm}"</p>
                <p class="small-text">Try searching for classes, assignments, books, or tools</p>
            </div>
        `;
        searchResults.classList.add('show');
    }
}

function getIconForType(type) {
    switch(type) {
        case 'class': return 'users';
        case 'teacher': return 'chalkboard-teacher';
        case 'student': return 'user-graduate';
        case 'book': return 'book';
        case 'assignment': return 'tasks';
        default: return 'search';
    }
}

function getTypeLabel(type) {
    switch(type) {
        case 'class': return 'Class';
        case 'teacher': return 'Teacher Tool';
        case 'student': return 'Student Tool';
        case 'book': return 'Book';
        case 'assignment': return 'Assignment';
        default: return 'Item';
    }
}

function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

function navigateToSearchResult(section, resultId) {
    // Hide search results
    const searchResults = document.getElementById('searchResults');
    const searchInput = document.getElementById('globalSearch');
    
    if (searchResults) searchResults.classList.remove('show');
    if (searchInput) searchInput.value = '';
    
    // Update active navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    const targetLink = document.querySelector(`.nav-link[data-section="${section}"]`);
    if (targetLink) {
        targetLink.classList.add('active');
    }
    
    // Scroll to section
    const targetSection = document.getElementById(section);
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        // Highlight the specific result (simulated)
        setTimeout(() => {
            showToast(`Found result in ${section.replace(/([A-Z])/g, ' $1').trim()}`, 'success');
            
            // Add visual highlight effect
            targetSection.style.boxShadow = '0 0 0 3px rgba(0, 178, 169, 0.3)';
            targetSection.style.transition = 'box-shadow 0.3s ease';
            
            setTimeout(() => {
                targetSection.style.boxShadow = 'none';
            }, 2000);
        }, 500);
    }
}

function initBookLinks() {
    // Calculus book
    const calculusBookBtn = document.getElementById('calculusBookBtn');
    if (calculusBookBtn) {
        calculusBookBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Open Thomas Calculus in a new tab?')) {
                window.open('https://mbookshelf.naingdroidapps.com/book/30455-thomas-calculus-14th-edition-#google_vignette', '_blank');
                showToast('Opening Thomas Calculus...', 'info');
            }
        });
    }

    // Advanced Calculus book
    const advancedCalculusBtn = document.getElementById('advancedCalculusBtn');
    if (advancedCalculusBtn) {
        advancedCalculusBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Open Advanced Calculus in a new tab?')) {
                window.open('https://dl.icdst.org/pdfs/files4/39e1817b05cf155433309dbb2f3289fe.pdf', '_blank');
                showToast('Opening Advanced Calculus...', 'info');
            }
        });
    }

    // Discrete Mathematics book
    const discreteMathBtn = document.getElementById('discreteMathBtn');
    if (discreteMathBtn) {
        discreteMathBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Open Discrete Mathematics in a new tab?')) {
                window.open('https://www.youseficlass.ir/wp-content/uploads/2023/07/Discrete-Mathematics-and-Its-Applications-8th-Edition.pdf', '_blank');
                showToast('Opening Discrete Mathematics...', 'info');
            }
        });
    }
}

function initHelpCenter() {
    // FAQ Help
    const faqHelp = document.getElementById('faqHelp');
    const browseFaqsBtn = document.getElementById('browseFaqsBtn');
    const closeFaqBtn = document.getElementById('closeFaqBtn');
    
    if (browseFaqsBtn && faqHelp) {
        browseFaqsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleHelpContent(faqHelp, 'faq');
            showToast('Opening FAQs and Guides...', 'info');
        });
        }
    
    if (closeFaqBtn && faqHelp) {
        closeFaqBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleHelpContent(faqHelp, 'faq');
        });
    }
    
    // Live Support
    const liveHelp = document.getElementById('liveHelp');
    const startChatBtn = document.getElementById('startChatBtn');
    const closeChatBtn = document.getElementById('closeChatBtn');
    const sendChatBtn = document.getElementById('sendChatBtn');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (startChatBtn && liveHelp) {
        startChatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleHelpContent(liveHelp, 'chat');
            isChatActive = true;
            showToast('Connecting to live support...', 'info');
            
            // Auto welcome message
            setTimeout(() => {
                addChatMessage('support', 'Hello! How can I help you today?');
            }, 1000);
        });
    }
    
    if (closeChatBtn && liveHelp) {
        closeChatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleHelpContent(liveHelp, 'chat');
            isChatActive = false;
            showToast('Chat ended. Thank you!', 'info');
        });
    }
    
    if (sendChatBtn && chatInput) {
        sendChatBtn.addEventListener('click', sendChatMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    // Contact Us
    const contactHelp = document.getElementById('contactHelp');
    const sendEmailBtn = document.getElementById('sendEmailBtn');
    const closeContactBtn = document.getElementById('closeContactBtn');
    const contactForm = document.getElementById('contactForm');
    
    if (sendEmailBtn && contactHelp) {
        sendEmailBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleHelpContent(contactHelp, 'contact');
            showToast('Opening contact form...', 'info');
        });
    }
    
    if (closeContactBtn && contactHelp) {
        closeContactBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleHelpContent(contactHelp, 'contact');
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const subject = document.getElementById('contactSubject').value;
            
            showToast(`Thank you ${name}! Your message has been sent. We'll respond within 24 hours.`, 'success');
            toggleHelpContent(contactHelp, 'contact');
            contactForm.reset();
        });
    }
    
    // Contact Support button
    const contactSupportBtn = document.getElementById('contactSupportBtn');
    if (contactSupportBtn) {
        contactSupportBtn.addEventListener('click', () => {
            showToast('Connecting you with our support team...', 'info');
            // Scroll to help center and open live chat
            document.querySelector('a[data-section="helpCenter"]').click();
            setTimeout(() => {
                if (liveHelp) {
                    toggleHelpContent(liveHelp, 'chat');
                    isChatActive = true;
                    setTimeout(() => {
                        addChatMessage('support', 'Hello! How can I help you today?');
                    }, 1000);
                }
            }, 500);
        });
    }
    
    // Help category click handlers
    document.querySelectorAll('.help-category').forEach(category => {
        category.addEventListener('click', function(e) {
            if (!e.target.closest('.btn') && !e.target.closest('.help-content')) {
                const type = this.id.includes('faq') ? 'faq' : 
                           this.id.includes('live') ? 'chat' : 'contact';
                toggleHelpContent(this, type);
            }
        });
    });
}

function toggleHelpContent(category, type) {
    const button = category.querySelector('.btn-outline');
    const content = category.querySelector('.help-content');
    
    if (!button || !content) return;
    
    if (content.style.display === 'block') {
        content.style.display = 'none';
        if (type === 'faq') {
            button.textContent = 'Browse FAQs';
        } else if (type === 'chat') {
            button.textContent = 'Start Chat';
        } else {
            button.textContent = 'Send Email';
        }
    } else {
        // Close other open help contents
        document.querySelectorAll('.help-content').forEach(content => {
            content.style.display = 'none';
        });
        
        // Reset all buttons
        document.querySelectorAll('.help-category .btn-outline').forEach(btn => {
            const parentId = btn.closest('.help-category').id;
            if (parentId.includes('faq')) {
                btn.textContent = 'Browse FAQs';
            } else if (parentId.includes('live')) {
                btn.textContent = 'Start Chat';
            } else {
                btn.textContent = 'Send Email';
            }
        });
        
        // Open this one
        content.style.display = 'block';
        if (type === 'faq') {
            button.textContent = 'Close FAQs';
        } else if (type === 'chat') {
            button.textContent = 'End Chat';
        } else {
            button.textContent = 'Cancel';
        }
    }
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput || !chatMessages || !chatInput.value.trim() || !isChatActive) return;
    
    // Add user message
    addChatMessage('user', chatInput.value);
    
    // Clear input
    const userMessage = chatInput.value;
    chatInput.value = '';
    
    // Auto-reply after delay
    setTimeout(() => {
        if (isChatActive) {
            let reply = 'Thank you for your message. Can you please provide more details?';
            
            if (userMessage.toLowerCase().includes('password') || userMessage.toLowerCase().includes('login')) {
                reply = 'For password issues, please use the "Forgot Password" link on the login page.';
            } else if (userMessage.toLowerCase().includes('assignment') || userMessage.toLowerCase().includes('submit')) {
                reply = 'You can submit assignments in the Assignments section. Make sure files are under 100MB.';
            } else if (userMessage.toLowerCase().includes('class') || userMessage.toLowerCase().includes('join')) {
                reply = 'To join a class, go to My Classes and click "Join Class". You\'ll need a class code from your teacher.';
            } else if (userMessage.toLowerCase().includes('grade') || userMessage.toLowerCase().includes('score')) {
                reply = 'Grades are updated by teachers. You can view them in the Results & Analytics section.';
            }
            
            addChatMessage('support', reply);
        }
    }, 1500);
}

function addChatMessage(sender, text) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <strong>${sender === 'support' ? 'Support Agent' : 'You'}:</strong> ${text}
        </div>
        <div class="message-time">${timeString}</div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function initResponsive() {
    // Update sidebar on window resize
    window.addEventListener('resize', () => {
        const sidebar = document.getElementById('sidebar');
        const mobileToggle = document.getElementById('mobileToggle');
        
        if (window.innerWidth > 992 && sidebar && mobileToggle) {
            sidebar.classList.remove('active');
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards for animation
    const animatedElements = document.querySelectorAll('.dashboard-card, .hub-tool, .book-card, .help-category, .event-item, .class-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ===== TEACHER HUB FUNCTIONS =====
function initTeacherHub() {
    // Tool buttons
    const toolButtons = document.querySelectorAll('.open-tool-btn');
    const backToToolsBtn = document.getElementById('backToToolsBtn');
    const toolSelection = document.getElementById('toolSelection');
    const toolInterface = document.getElementById('toolInterface');
    const currentToolTitle = document.getElementById('currentToolTitle');
    
    // View All Tools button
    const viewAllToolsBtn = document.getElementById('viewAllToolsBtn');
    if (viewAllToolsBtn) {
        viewAllToolsBtn.addEventListener('click', () => {
            if (toolInterface && toolInterface.style.display === 'block') {
                showToast('Already viewing all tools', 'info');
            } else if (toolSelection) {
                toolSelection.style.display = 'block';
                if (toolInterface) toolInterface.style.display = 'none';
                showToast('Viewing all teacher tools', 'info');
            }
        });
    }
    
    // Tool buttons
    toolButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tool = this.getAttribute('data-tool');
            openTeacherTool(tool);
        });
    });
    
    // Back to tools button
    if (backToToolsBtn && toolSelection && toolInterface) {
        backToToolsBtn.addEventListener('click', () => {
            toolSelection.style.display = 'block';
            toolInterface.style.display = 'none';
            currentTeacherTool = null;
            showToast('Returned to tool selection', 'info');
        });
    }
    
    // Assignment Creation Tool
    const publishAssignmentBtn = document.getElementById('publishAssignmentBtn');
    const assignmentFiles = document.getElementById('assignmentFiles');
    const fileList = document.getElementById('fileList');
    
    if (publishAssignmentBtn) {
        publishAssignmentBtn.addEventListener('click', () => {
            const title = document.getElementById('assignmentTitle');
            const className = document.getElementById('assignmentClass');
            const dueDate = document.getElementById('assignmentDueDate');
            
            if (!title || !className || !dueDate || !title.value || !className.value || !dueDate.value) {
                showToast('Please fill in all required fields', 'error');
                return;
            }
            
            showToast(`Assignment "${title.value}" published successfully!`, 'success');
            
            // Reset form
            title.value = '';
            className.value = '';
            document.getElementById('assignmentDescription').value = '';
            dueDate.value = '';
            document.getElementById('assignmentPoints').value = '100';
            if (fileList) fileList.innerHTML = '';
        });
    }
    
    if (assignmentFiles && fileList) {
        assignmentFiles.addEventListener('change', function() {
            fileList.innerHTML = '';
            Array.from(this.files).forEach((file, index) => {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';
                fileItem.innerHTML = `
                    <span>${file.name} (${formatFileSize(file.size)})</span>
                    <button class="btn-action remove-file" data-index="${index}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                fileList.appendChild(fileItem);
            });
            
            // Add remove file functionality
            document.querySelectorAll('.remove-file').forEach(button => {
                button.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    const dt = new DataTransfer();
                    const files = assignmentFiles.files;
                    
                    for (let i = 0; i < files.length; i++) {
                        if (i !== index) {
                            dt.items.add(files[i]);
                        }
                    }
                    
                    assignmentFiles.files = dt.files;
                    this.closest('.file-item').remove();
                });
            });
        });
    }
    
    // Grading Tool
    const exportGradesBtn = document.getElementById('exportGradesBtn');
    const releaseGradesBtn = document.getElementById('releaseGradesBtn');
    const gradeValues = document.querySelectorAll('.grade-value');
    const saveGradeButtons = document.querySelectorAll('.save-grade');
    
    if (exportGradesBtn) {
        exportGradesBtn.addEventListener('click', () => {
            showToast('Exporting grades to CSV file...', 'info');
        });
    }
    
    if (releaseGradesBtn) {
        releaseGradesBtn.addEventListener('click', () => {
            if (confirm('Release all grades to students?')) {
                showToast('All grades released to students', 'success');
            }
        });
    }
    
    // Save grade buttons
    saveGradeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const gradeItem = this.closest('.grading-item');
            const studentName = gradeItem.querySelector('h4').textContent;
            showToast(`Grade saved for ${studentName}`, 'success');
        });
    });
    
    // Grade input changes
    gradeValues.forEach(input => {
        input.addEventListener('change', function() {
            const value = parseInt(this.value);
            if (value < 0) this.value = 0;
            if (value > 100) this.value = 100;
        });
    });
    
    // Parent Communication Tool
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const postAnnouncementBtn = document.getElementById('postAnnouncementBtn');
    const generateAllReportsBtn = document.getElementById('generateAllReportsBtn');
    const commTabs = document.querySelectorAll('.comm-tab');
    
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', () => {
            const subject = document.getElementById('messageSubject');
            if (!subject || !subject.value) {
                showToast('Please enter a message subject', 'error');
                return;
            }
            showToast(`Message sent to parents: "${subject.value}"`, 'success');
            subject.value = '';
            document.getElementById('messageBody').value = '';
        });
    }
    
    if (postAnnouncementBtn) {
        postAnnouncementBtn.addEventListener('click', () => {
            const title = document.getElementById('announcementTitle');
            if (!title || !title.value) {
                showToast('Please enter an announcement title', 'error');
                return;
            }
            showToast(`Announcement posted: "${title.value}"`, 'success');
            title.value = '';
            document.getElementById('announcementContent').value = '';
        });
    }
    
    if (generateAllReportsBtn) {
        generateAllReportsBtn.addEventListener('click', () => {
            showToast('Generating all progress reports...', 'info');
            setTimeout(() => {
                showToast('Progress reports generated and ready for download', 'success');
            }, 2000);
        });
    }
    
    // Communication tabs
    commTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab
            commTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            document.querySelectorAll('.comm-tab-content').forEach(content => {
                content.classList.remove('active');
            });
            const targetTab = document.getElementById(tabName + 'Tab');
            if (targetTab) {
                targetTab.classList.add('active');
            }
        });
    });
    
    // Create Lesson button
    const createLessonBtn = document.getElementById('createLessonBtn');
    if (createLessonBtn) {
        createLessonBtn.addEventListener('click', () => {
            showToast('Opening lesson creation tool...', 'info');
            openTeacherTool('assignment'); // Using assignment tool for lesson creation
        });
    }
}

function openTeacherTool(tool) {
    const toolSelection = document.getElementById('toolSelection');
    const toolInterface = document.getElementById('toolInterface');
    const currentToolTitle = document.getElementById('currentToolTitle');
    
    if (!toolSelection || !toolInterface || !currentToolTitle) return;
    
    // Hide all tool contents
    document.querySelectorAll('.tool-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Show selected tool
    let toolName = '';
    switch(tool) {
        case 'assignment':
            const assignmentTool = document.getElementById('assignmentTool');
            if (assignmentTool) {
                assignmentTool.style.display = 'block';
                toolName = 'Create Assignment';
            }
            break;
        case 'grading':
            const gradingTool = document.getElementById('gradingTool');
            if (gradingTool) {
                gradingTool.style.display = 'block';
                toolName = 'Grade Submissions';
            }
            break;
        case 'analytics':
            const analyticsTool = document.getElementById('analyticsTool');
            if (analyticsTool) {
                analyticsTool.style.display = 'block';
                toolName = 'Class Analytics';
            }
            break;
        case 'parentComm':
            const parentCommTool = document.getElementById('parentCommTool');
            if (parentCommTool) {
                parentCommTool.style.display = 'block';
                toolName = 'Parent Communication';
            }
            break;
    }
    
    if (toolName) {
        currentTeacherTool = tool;
        currentToolTitle.textContent = toolName;
        toolSelection.style.display = 'none';
        toolInterface.style.display = 'block';
        
        showToast(`Opening ${toolName} tool...`, 'info');
    }
}

// ===== STUDENT HUB FUNCTIONS =====
function initStudentHub() {
    // Tool buttons
    const toolButtons = document.querySelectorAll('.open-student-tool-btn');
    const backToStudentToolsBtn = document.getElementById('backToStudentToolsBtn');
    const toolSelection = document.getElementById('studentToolSelection');
    const toolInterface = document.getElementById('studentToolInterface');
    const currentToolTitle = document.getElementById('currentStudentToolTitle');
    
    // View All Tools button
    const viewAllStudentToolsBtn = document.getElementById('viewAllStudentToolsBtn');
    if (viewAllStudentToolsBtn) {
        viewAllStudentToolsBtn.addEventListener('click', () => {
            if (toolInterface && toolInterface.style.display === 'block') {
                showToast('Already viewing all tools', 'info');
            } else if (toolSelection) {
                toolSelection.style.display = 'block';
                if (toolInterface) toolInterface.style.display = 'none';
                showToast('Viewing all student tools', 'info');
            }
        });
    }
    
    // Tool buttons
    toolButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tool = this.getAttribute('data-tool');
            openStudentTool(tool);
        });
    });
    
    // Back to tools button
    if (backToStudentToolsBtn && toolSelection && toolInterface) {
        backToStudentToolsBtn.addEventListener('click', () => {
            toolSelection.style.display = 'block';
            toolInterface.style.display = 'none';
            currentStudentTool = null;
            showToast('Returned to tool selection', 'info');
        });
    }
    
    // Submit Work Tool
    const selectAssignment = document.getElementById('selectAssignment');
    const assignmentDetails = document.getElementById('assignmentDetails');
    const submitAssignmentBtn = document.getElementById('submitAssignmentBtn');
    const saveDraftBtn = document.getElementById('saveDraftBtn');
    const fileUploadArea = document.getElementById('fileUploadArea');
    const studentFiles = document.getElementById('studentFiles');
    const studentFileList = document.getElementById('studentFileList');
    
    if (selectAssignment && assignmentDetails) {
        selectAssignment.addEventListener('change', function() {
            if (this.value) {
                assignmentDetails.style.display = 'block';
                // Update assignment details based on selection
                const assignmentTitle = assignmentDetails.querySelector('h4');
                const assignmentInfo = assignmentDetails.querySelector('.assignment-info');
                
                switch(this.value) {
                    case 'mathQuiz':
                        if (assignmentTitle) assignmentTitle.textContent = 'Algebra Chapter 3 Quiz';
                        if (assignmentInfo) assignmentInfo.textContent = 'Mathematics 101 • Due: Jan 25, 2026 • 15% of grade';
                        break;
                    case 'scienceLab':
                        if (assignmentTitle) assignmentTitle.textContent = 'Science Lab Report';
                        if (assignmentInfo) assignmentInfo.textContent = 'Science Discovery • Due: Jan 28, 2026 • 20% of grade';
                        break;
                    case 'literatureEssay':
                        if (assignmentTitle) assignmentTitle.textContent = 'Literature Essay';
                        if (assignmentInfo) assignmentInfo.textContent = 'Literature & Composition • Due: Jan 30, 2026 • 20% of grade';
                        break;
                    case 'programmingProject':
                        if (assignmentTitle) assignmentTitle.textContent = 'Programming Project';
                        if (assignmentInfo) assignmentInfo.textContent = 'Computer Science Basics • Due: Jan 15, 2026 • 25% of grade';
                        break;
                }
            } else {
                assignmentDetails.style.display = 'none';
            }
        });
    }
    
    if (submitAssignmentBtn) {
        submitAssignmentBtn.addEventListener('click', () => {
            const assignmentName = selectAssignment ? selectAssignment.options[selectAssignment.selectedIndex].text : 'Assignment';
            const confirmOriginal = document.getElementById('confirmOriginal');
            if (!confirmOriginal || !confirmOriginal.checked) {
                showToast('Please confirm this is your original work', 'error');
                return;
            }
            showToast(`Assignment "${assignmentName}" submitted successfully!`, 'success');
            
            // Reset form
            if (selectAssignment) selectAssignment.value = '';
            if (assignmentDetails) assignmentDetails.style.display = 'none';
            const submissionText = document.getElementById('submissionText');
            if (submissionText) submissionText.value = '';
            if (studentFileList) studentFileList.innerHTML = '';
            if (confirmOriginal) confirmOriginal.checked = false;
        });
    }
    
    if (saveDraftBtn) {
        saveDraftBtn.addEventListener('click', () => {
            showToast('Draft saved successfully', 'success');
        });
    }
    
    // File upload
    if (fileUploadArea && studentFiles) {
        fileUploadArea.addEventListener('click', () => {
            studentFiles.click();
        });
        
        studentFiles.addEventListener('change', function() {
            if (!studentFileList) return;
            
            studentFileList.innerHTML = '';
            Array.from(this.files).forEach((file, index) => {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';
                fileItem.innerHTML = `
                    <span>${file.name} (${formatFileSize(file.size)})</span>
                    <button class="btn-action remove-student-file" data-index="${index}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                studentFileList.appendChild(fileItem);
            });
            
            // Add remove file functionality
            document.querySelectorAll('.remove-student-file').forEach(button => {
                button.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    const dt = new DataTransfer();
                    const files = studentFiles.files;
                    
                    for (let i = 0; i < files.length; i++) {
                        if (i !== index) {
                            dt.items.add(files[i]);
                        }
                    }
                    
                    studentFiles.files = dt.files;
                    this.closest('.file-item').remove();
                });
            });
        });
    }
    
    // Study Groups Tool
    const createGroupBtn = document.getElementById('createGroupBtn');
    const sendGroupMessageBtn = document.getElementById('sendGroupMessageBtn');
    const groupChatInput = document.getElementById('groupChatInput');
    
    if (createGroupBtn) {
        createGroupBtn.addEventListener('click', () => {
            showToast('Opening study group creation form...', 'info');
        });
    }
    
    if (sendGroupMessageBtn && groupChatInput) {
        sendGroupMessageBtn.addEventListener('click', sendGroupChatMessage);
        groupChatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendGroupChatMessage();
            }
        });
    }
    
    // View Assignments button
    const viewAssignmentsBtn = document.getElementById('viewAssignmentsBtn');
    if (viewAssignmentsBtn) {
        viewAssignmentsBtn.addEventListener('click', () => {
            showToast('Opening assignments...', 'info');
            // Switch to assignments view
            document.querySelector('a[data-section="assignments"]').click();
            setTimeout(() => {
                // Switch to student view in assignments
                const studentBtn = document.querySelector('.toggle-btn[data-role="student"]');
                if (studentBtn) {
                    studentBtn.click();
                }
            }, 500);
        });
    }
}

function openStudentTool(tool) {
    const toolSelection = document.getElementById('studentToolSelection');
    const toolInterface = document.getElementById('studentToolInterface');
    const currentToolTitle = document.getElementById('currentStudentToolTitle');
    
    if (!toolSelection || !toolInterface || !currentToolTitle) return;
    
    // Hide all tool contents
    document.querySelectorAll('.tool-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Show selected tool
    let toolName = '';
    switch(tool) {
        case 'courses':
            const coursesTool = document.getElementById('coursesTool');
            if (coursesTool) {
                coursesTool.style.display = 'block';
                toolName = 'My Courses';
            }
            break;
        case 'submit':
            const submitTool = document.getElementById('submitTool');
            if (submitTool) {
                submitTool.style.display = 'block';
                toolName = 'Submit Work';
            }
            break;
        case 'progress':
            const progressTool = document.getElementById('progressTool');
            if (progressTool) {
                progressTool.style.display = 'block';
                toolName = 'Track Progress';
            }
            break;
        case 'studyGroups':
            const studyGroupsTool = document.getElementById('studyGroupsTool');
            if (studyGroupsTool) {
                studyGroupsTool.style.display = 'block';
                toolName = 'Study Groups';
            }
            break;
    }
    
    if (toolName) {
        currentStudentTool = tool;
        currentToolTitle.textContent = toolName;
        toolSelection.style.display = 'none';
        toolInterface.style.display = 'block';
        
        showToast(`Opening ${toolName} tool...`, 'info');
    }
}

function sendGroupChatMessage() {
    const groupChatInput = document.getElementById('groupChatInput');
    const groupChatMessages = document.getElementById('groupChatMessages');
    
    if (!groupChatInput || !groupChatMessages || !groupChatInput.value.trim()) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    
    const now = new Date();
    const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <strong>You:</strong> ${groupChatInput.value}
        </div>
        <div class="message-time">${timeString}</div>
    `;
    
    groupChatMessages.appendChild(messageDiv);
    groupChatInput.value = '';
    groupChatMessages.scrollTop = groupChatMessages.scrollHeight;
    
    // Auto-reply from group members
    setTimeout(() => {
        const replies = [
            "That's a great question!",
            "I was wondering about that too.",
            "Can someone share their notes on this?",
            "Let's discuss this in our next meeting.",
            "I found this resource helpful: [link]"
        ];
        
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const members = ['Alex', 'Maria', 'David', 'Sarah'];
        const randomMember = members[Math.floor(Math.random() * members.length)];
        
        const replyDiv = document.createElement('div');
        replyDiv.className = 'message other';
        
        const replyTime = new Date();
        const replyTimeString = replyTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        replyDiv.innerHTML = `
            <div class="message-content">
                <strong>${randomMember}:</strong> ${randomReply}
            </div>
            <div class="message-time">${replyTimeString}</div>
        `;
        
        groupChatMessages.appendChild(replyDiv);
        groupChatMessages.scrollTop = groupChatMessages.scrollHeight;
    }, 1000);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('globalSearch');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Escape to close modals and dropdowns
    if (e.key === 'Escape') {
        const loginModal = document.getElementById('loginModal');
        if (loginModal) loginModal.classList.remove('show');
        
        const userDropdownMenu = document.getElementById('userDropdownMenu');
        if (userDropdownMenu) userDropdownMenu.classList.remove('show');
        
        const searchResults = document.getElementById('searchResults');
        if (searchResults) searchResults.classList.remove('show');
        
        const sidebar = document.getElementById('sidebar');
        const mobileToggle = document.getElementById('mobileToggle');
        if (sidebar && sidebar.classList.contains('active') && mobileToggle) {
            sidebar.classList.remove('active');
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }
});

// ===== OFFLINE DETECTION =====
window.addEventListener('online', () => {
    showToast('Back online! All features are now available.', 'success');
});

window.addEventListener('offline', () => {
    showToast('You are offline. Some features may be limited.', 'warning');
});