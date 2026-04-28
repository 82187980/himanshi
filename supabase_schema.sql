-- 1. Create custom enums
CREATE TYPE role_enum AS ENUM ('user', 'admin');
CREATE TYPE status_enum AS ENUM ('present', 'absent', 'late');
CREATE TYPE notification_type_enum AS ENUM ('attendance', 'marksheet', 'announcement', 'system');

-- 2. Create tables
CREATE TABLE public.students (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id), -- links to Supabase Auth
    roll_number VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(320),
    phone VARCHAR(20),
    branch VARCHAR(100) NOT NULL,
    semester INTEGER NOT NULL,
    enrollment_date TIMESTAMP DEFAULT NOW() NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);

CREATE TABLE public.attendance (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES public.students(id),
    date TIMESTAMP NOT NULL,
    status status_enum NOT NULL,
    scanned_at TIMESTAMP DEFAULT NOW() NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

CREATE TABLE public.marksheets (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES public.students(id),
    semester INTEGER NOT NULL,
    subject VARCHAR(255) NOT NULL,
    marks INTEGER,
    total_marks INTEGER,
    grade VARCHAR(5),
    file_url TEXT,
    uploaded_at TIMESTAMP DEFAULT NOW() NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);

CREATE TABLE public.branches (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    description TEXT,
    department_head VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- 3. Setup Row Level Security (RLS) Policies
-- This ensures students can only see their own attendance/marksheets
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marksheets ENABLE ROW LEVEL SECURITY;

-- Allow students to read their own profile
CREATE POLICY "Students can view their own profile" 
ON public.students FOR SELECT 
USING (auth.uid() = user_id);

-- Allow students to read their own attendance
CREATE POLICY "Students can view their own attendance" 
ON public.attendance FOR SELECT 
USING (
  student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
);

-- Allow students to insert their own attendance (Smart Attendance)
CREATE POLICY "Students can record their own attendance" 
ON public.attendance FOR INSERT 
WITH CHECK (
  student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
);
