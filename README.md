
# Zerdeli EDUCATION
## 🚀 Быстрый старт

### Запуск текущего проекта

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev server
npm run dev

ERP-система для управления учебным заведением — школой подготовки к ЕНТ. Полнофункциональная платформа для администрирования студентов, преподавателей, курсов, посещаемости и оценок.

Оригинальный дизайн: https://www.figma.com/design/kh4a3IPbkufYujJSk9cBPF/Meditation-app-design

---

## 📋 Содержание

1. [Описание проекта](#-описание-проекта)
2. [Структура проекта](#-структура-проекта)
3. [Технический стек](#-технический-стек)
4. [Ролевая модель (RBAC)](#-ролевая-модель-rbac)
5. [Архитектура](#-архитектура)
6. [Быстрый старт](#-быстрый-старт)
7. [Полная реализация с Backend](#-полная-реализация-с-backend)
8. [Оценка и рекомендации](#-оценка-и-рекомендации)

---

## 🎯 Описание проекта

### Что это?

Zerdeli EDUCATION — это web-приложение для управления учебным процессом. Система позволяет:

- **Администраторам и директорам** управлять всеми аспектами школы (студенты, преподаватели, курсы)
- **Кураторам** контролировать студентов своей группы, отслеживать посещаемость и оценки
- **Преподавателям** вести посещаемость, вносить оценки, просматривать информацию о курсах
- **Студентам** просматривать свой профиль, расписание и оценки

### Ключевые возможности

✅ Управление студентами (создание, редактирование, удаление профилей)  
✅ Управление преподавателями и кураторами  
✅ Управление курсами и расписанием  
✅ Отслеживание посещаемости студентов  
✅ Система оценок и записей  
✅ Система ролей и прав доступа (RBAC)  
✅ Профили пользователей с детальной информацией  
✅ Дашборды для разных ролей  

---

## 📁 Структура проекта

### Frontend (React + Vite)

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/            # Компоненты дашбордов и страниц
│   │   │   ├── Dashboard.tsx      # Главный дашборд
│   │   │   ├── AllStudents.tsx    # Список всех студентов
│   │   │   ├── AllCourses.tsx     # Список всех курсов
│   │   │   ├── AllProfessors.tsx  # Список преподавателей
│   │   │   ├── StudentProfile.tsx # Профиль студента
│   │   │   ├── Attendance.tsx     # Отслеживание посещаемости
│   │   │   ├── ScoreInput.tsx     # Внесение оценок
│   │   │   ├── CuratorDashboard.tsx # Панель куратора
│   │   │   ├── Add*.tsx files     # Компоненты создания объектов
│   │   │   └── Edit*.tsx files    # Компоненты редактирования
│   │   ├── ui/                   # UI компоненты (shadcn/ui)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── table.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   └── ...
│   │   ├── Layout.tsx            # Главный layout с навигацией
│   │   ├── Login.tsx             # Страница входа
│   │   └── figma/
│   │       └── ImageWithFallback.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx       # Контекст аутентификации
│   ├── data/
│   │   └── mockData.ts           # Моковые данные (БД в памяти)
│   ├── routes.tsx                # Конфигурация маршрутов
│   └── App.tsx                   # Точка входа приложения
├── main.tsx
└── styles/
    ├── index.css
    ├── tailwind.css
    ├── fonts.css
    └── theme.css

package.json
vite.config.ts
tailwind.config.ts
```

### Логическая структура

```
Аутентификация
    ↓
AuthContext (управление текущим пользователем и его ролью)
    ↓
Layout (выбор навигации в зависимости от роли)
    ↓
Router (маршруты, доступные для каждой роли)
    ↓
Dashboard Components (компоненты рендерят данные из mockData)
    ↓
mockData.ts (статические данные вместо API запросов)
```

---

## 🛠 Технический стек

### Frontend
- **React 18.3** — UI библиотека
- **Vite 6.3** — быстрый bundle and dev server
- **TypeScript** — статическая типизация
- **React Router 7.13** — маршрутизация
- **Tailwind CSS 4.1** — утилит-первый CSS фреймворк
- **shadcn/ui** — компоненты UI (Radix UI + Tailwind)
- **Recharts 2.15** — графики и диаграммы
- **Lucide React** — иконки
- **React Hook Form** — управление формами
- **Sonner 2.0** — toast уведомления

### Текущее состояние
- ✅ Полный frontend UI
- ⚠️ Mock данные в памяти (mockData.ts)
- ❌ Backend API (нет)
- ❌ База данных (нет)
- ❌ Реальная аутентификация (mock login)
- ❌ Персистентность данных (все теряется при перезагрузке)

---

## 👥 Ролевая модель (RBAC)

Система поддерживает 5 ролей с разными уровнями доступа:

### 1. **Admin** (Администратор)
- Полный доступ к системе
- Управление всеми студентами, преподавателями, курсами
- Кнопка добавления (+ button) видна
- Доступ ко всем дашбордам

### 2. **Director** (Директор)
- Практически полный доступ (как admin)
- Управление школой и всеми ресурсами
- Кнопка добавления видна
- Полный доступ к отчетам

### 3. **Curator** (Куратор группы)
- Ограниченный доступ
- Куратор дашборд для просмотра своих студентов
- **Кнопка добавления скрыта** (не может создавать ресурсы)
- Видит только студентов в своей группе
- Может отслеживать посещаемость и оценки

### 4. **Teacher** (Преподаватель)
- Доступ к своим курсам
- Отслеживание посещаемости в своих курсах
- Внесение оценок студентов

### 5. **Student** (Студент)
- Просмотр своего профиля
- Просмотр расписания и курсов
- Просмотр оценок и посещаемости

### Реализация RBAC

```typescript
// src/app/contexts/AuthContext.tsx
user?.role // текущая роль

// src/app/components/Layout.tsx
const canManage = isAdmin || isDirector;      // кто может управлять
const isCurator = user?.role === 'curator';   // определение роли
const isTeacher = user?.role === 'teacher';   // определение роли

// Условная навигация в зависимости от роли
if (canManage) {
  // показать кнопки управления
}
```

---

## 🏗 Архитектура

### Frontend архитектура

```
┌─────────────────────────────────────┐
│         Login Component             │
│   (Mock: admin/curator/teacher)     │
└──────────────┬──────────────────────┘
               │
               ↓
┌─────────────────────────────────────┐
│        AuthContext                  │
│  ├─ user object                     │
│  ├─ role-based access control       │
│  └─ logout function                 │
└──────────────┬──────────────────────┘
               │
               ↓
┌─────────────────────────────────────┐
│        Layout Component             │
│  ├─ Sidebar navigation              │
│  │  └─ Dynamic based on role        │
│  ├─ Header with user menu           │
│  └─ Main content area (Outlet)      │
└──────────────┬──────────────────────┘
               │
               ↓
┌─────────────────────────────────────┐
│      React Router Outlet            │
│  (Маршруты видны/скрыты по ролям)  │
└──────────────┬──────────────────────┘
               │
        ┌──────┼──────┐
        ↓      ↓      ↓
  Dashboard AllCourses StudentProfile
```

### Текущий поток данных (Mock)

```
mockData.ts
    ├─ mockStudents  → AllStudents.tsx → Table UI
    ├─ mockCourses   → AllCourses.tsx → Table UI
    ├─ mockProfessors → AllProfessors.tsx → Table UI
    └─ ...

Изменения = setState в React (не сохраняются)
```

---

## 🚀 Быстрый старт

### Запуск текущего проекта

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev server
npm run dev

# 3. Открыть в браузере
http://localhost:5173

# 4. Тестовые учетные данные (mock)
# Роль: admin/curator/teacher
# Пароль: любой
```

### Тестовые данные

- **5 студентов** с разными группами и кураторами
- **3 преподавателя** с разными предметами
- **6 курсов** с расписанием и преподавателями
- **2 куратора** для управления группами

---

## 📝 Полная реализация с Backend

Для превращения прототипа в production-ready систему нужны следующие шаги:

### Phase 1: Setup Backend & Database

#### 1.1 Поднять MongoDB

```bash
# Option 1: Local MongoDB
brew install mongodb-community
brew services start mongodb-community

# Option 2: Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Option 3: MongoDB Atlas (облачное решение)
# https://www.mongodb.com/cloud/atlas
```

#### 1.2 Создать Spring Boot проект

```bash
# Использовать Spring Boot Starter
# https://start.spring.io

# Зависимости:
- Spring Web
- Spring Data MongoDB
- Spring Security
- Spring Validation
- Lombok
- Jackson
```

#### 1.3 Структура Spring Boot проекта

```
zerdeli-backend/
├── src/main/java/com/zerdeli/education/
│   ├── ZerdeliApplication.java          # Main class
│   ├── config/
│   │   ├── SecurityConfig.java          # Spring Security, JWT
│   │   ├── MongoConfig.java             # MongoDB config
│   │   └── CorsConfig.java              # CORS configuration
│   ├── controller/
│   │   ├── AuthController.java          # Login, register, logout
│   │   ├── StudentController.java       # CRUD операции
│   │   ├── CourseController.java
│   │   ├── ProfessorController.java
│   │   ├── AttendanceController.java
│   │   └── ScoreController.java
│   ├── service/
│   │   ├── AuthService.java             # Бизнес логика auth
│   │   ├── StudentService.java          # Бизнес логика студентов
│   │   ├── CourseService.java
│   │   ├── ProfessorService.java
│   │   ├── AttendanceService.java
│   │   ├── ScoreService.java
│   │   └── JwtTokenProvider.java        # JWT token management
│   ├── repository/
│   │   ├── StudentRepository.java       # MongoDB queries
│   │   ├── CourseRepository.java
│   │   ├── ProfessorRepository.java
│   │   └── AttendanceRepository.java
│   ├── model/
│   │   ├── User.java                    # Base user entity
│   │   ├── Student.java
│   │   ├── Professor.java
│   │   ├── Course.java
│   │   ├── Attendance.java
│   │   ├── Score.java
│   │   ├── Role.java                    # ENUM: ADMIN, CURATOR...
│   │   └── dto/                         # Data Transfer Objects
│   │       ├── StudentDTO.java
│   │       ├── CourseDTO.java
│   │       └── ...
│   ├── exception/
│   │   ├── ResourceNotFoundException.java
│   │   ├── UnauthorizedException.java
│   │   └── GlobalExceptionHandler.java
│   └── security/
│       ├── JwtAuthenticationFilter.java
│       ├── JwtAuthenticationEntryPoint.java
│       └── UserDetailsServiceImpl.java
├── src/main/resources/
│   ├── application.properties            # DB config, JWT settings
│   └── application-dev.properties
├── pom.xml                               # Maven dependencies
└── docker-compose.yml                    # MongoDB + Spring Boot
```

### Phase 2: MongoDB Schema Design

#### 2.1 Collection: users (базовая информация)

```javascript
db.users.insertOne({
  _id: ObjectId("..."),
  email: "admin@zerdeli.kz",
  passwordHash: "bcrypt_hash_...",
  firstName: "Қайрат",
  lastName: "Нұрланов",
  role: "ADMIN",                    // ENUM
  status: "ACTIVE",                 // ENUM
  createdAt: ISODate("2025-01-15"),
  updatedAt: ISODate("2025-01-15")
})
```

#### 2.2 Collection: students

```javascript
db.students.insertOne({
  _id: ObjectId("..."),
  userId: ObjectId("..."),           // Reference to users
  firstName: "Айгерім",
  lastName: "Бекова",
  iin: "041205400123",
  group: "Math-A1",
  curator: ObjectId("..."),          // Reference to professor (curator)
  dateOfBirth: ISODate("2004-12-05"),
  gender: "female",
  phone: "+7 701 234 5678",
  email: "aigerim.bekova@zerdeli.kz",
  profileSubjects: ["Математика", "Физика"],
  courses: [ObjectId("..."), ObjectId("...")], // Array of course IDs
  parentName: "Бекова Гүлжан",
  parentPhone: "+7 701 234 5679",
  address: "г. Алматы, мкр. Алатау, д. 12",
  attendanceRate: 95,
  averageScore: 88,
  status: "ACTIVE",
  enrollmentDate: ISODate("2024-09-01"),
  attendanceHistory: [
    { date: ISODate("2025-03-20"), status: "PRESENT" },
    { date: ISODate("2025-03-19"), status: "PRESENT" }
  ],
  scoreHistory: [
    { date: ISODate("2025-03-15"), subject: "Mathematics", score: 92, maxScore: 100, type: "EXAM" }
  ],
  notes: [
    { id: ObjectId("..."), author: "Сауле Әміров", date: ISODate("2025-03-15"), content: "...", type: "ACHIEVEMENT" }
  ]
})
```

#### 2.3 Collection: professors

```javascript
db.professors.insertOne({
  _id: ObjectId("..."),
  userId: ObjectId("..."),
  firstName: "Қайрат",
  lastName: "Нұрланов",
  role: "TEACHER",                  // ENUM: TEACHER, CURATOR
  email: "kairat.nurlanov@zerdeli.kz",
  phone: "+7 701 111 2222",
  dateOfBirth: ISODate("1985-05-15"),
  gender: "male",
  address: "г. Алматы, мкр. Самал-2",
  university: "КазНУ им. аль-Фараби",
  specialization: "Математика и информатика",
  subjects: ["Математика", "Алгебра"],
  groups: ["Math-A1", "Math-A2"],   // Для кураторов
  courses: [ObjectId("..."), ObjectId("...")],
  employmentDate: ISODate("2020-09-01"),
  status: "ACTIVE"
})
```

#### 2.4 Collection: courses

```javascript
db.courses.insertOne({
  _id: ObjectId("..."),
  code: "MATH-101",
  name: "Математика. Подготовка к ЕНТ",
  description: "Комплексный курс подготовки...",
  department: "Математика",
  professor: ObjectId("..."),       // Reference to professor
  subjects: ["Математика", "Алгебра"],
  credits: 3,
  duration: 16,                     // weeks
  maxStudents: 30,
  enrolledStudents: 45,
  students: [ObjectId("..."), ...], // Array of student IDs
  schedule: "Пн, Ср, Пт - 10:00 AM",
  semester: "Весна 2025",
  type: "Основной курс",
  status: "ACTIVE",                 // ENUM
  startDate: ISODate("2025-01-15"),
  endDate: ISODate("2025-05-30")
})
```

#### 2.5 Collection: attendance

```javascript
db.attendance.insertOne({
  _id: ObjectId("..."),
  student: ObjectId("..."),
  course: ObjectId("..."),
  date: ISODate("2025-03-20"),
  status: "PRESENT",                // ENUM: PRESENT, ABSENT, LATE
  markedBy: ObjectId("..."),        // Professor ID
  createdAt: ISODate("2025-03-20")
})
```

#### 2.6 Collection: scores

```javascript
db.scores.insertOne({
  _id: ObjectId("..."),
  student: ObjectId("..."),
  course: ObjectId("..."),
  subject: "Mathematics",
  date: ISODate("2025-03-15"),
  score: 92,
  maxScore: 100,
  type: "EXAM",                     // ENUM: QUIZ, HOMEWORK, EXAM, PROJECT
  enteredBy: ObjectId("..."),       // Professor ID
  createdAt: ISODate("2025-03-15")
})
```

### Phase 3: Реализовать Backend API

#### 3.1 Entity классы (Spring Data MongoDB)

```java
// src/main/java/com/zerdeli/education/model/Student.java
package com.zerdeli.education.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;
import lombok.Data;
import java.time.LocalDate;
import java.util.*;

@Data
@Document(collection = "students")
public class Student {
    @Id
    private String id;
    
    private String firstName;
    private String lastName;
    private String iin;
    private String group;
    
    @DBRef
    private User curator;
    
    private LocalDate dateOfBirth;
    private String gender;
    private String phone;
    private String email;
    private List<String> profileSubjects;
    
    @DBRef
    private List<Course> courses;
    
    private String parentName;
    private String parentPhone;
    private String address;
    
    private int attendanceRate;
    private double averageScore;
    private String status;
    private LocalDate enrollmentDate;
    
    private List<AttendanceRecord> attendanceHistory;
    private List<ScoreRecord> scoreHistory;
    private List<Note> notes;
    
    private LocalDate createdAt;
    private LocalDate updatedAt;
}

// AttendanceRecord - embedded document
@Data
class AttendanceRecord {
    private LocalDate date;
    private String status;  // PRESENT, ABSENT, LATE
}

// ScoreRecord - embedded document
@Data
class ScoreRecord {
    private LocalDate date;
    private String subject;
    private int score;
    private int maxScore;
    private String type;  // QUIZ, HOMEWORK, EXAM, PROJECT
}

// Note - embedded document
@Data
class Note {
    private String id = UUID.randomUUID().toString();
    private String author;
    private LocalDate date;
    private String content;
    private String type;  // GENERAL, ALERT, ACHIEVEMENT
}
```

#### 3.2 Repository

```java
// src/main/java/com/zerdeli/education/repository/StudentRepository.java
package com.zerdeli.education.repository;

import com.zerdeli.education.model.Student;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends MongoRepository<Student, String> {
    Optional<Student> findByEmail(String email);
    Optional<Student> findByIin(String iin);
    List<Student> findByGroup(String group);
    List<Student> findByCuratorId(String curatorId);
    List<Student> findByStatus(String status);
    List<Student> findByFirstNameContainingIgnoreCase(String firstName);
}
```

#### 3.3 Service

```java
// src/main/java/com/zerdeli/education/service/StudentService.java
package com.zerdeli.education.service;

import com.zerdeli.education.model.Student;
import com.zerdeli.education.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class StudentService {
    
    @Autowired
    private StudentRepository studentRepository;
    
    public Student createStudent(Student student) {
        student.setCreatedAt(LocalDate.now());
        student.setUpdatedAt(LocalDate.now());
        return studentRepository.save(student);
    }
    
    public Student updateStudent(String id, Student studentDetails) {
        Student student = studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        
        student.setFirstName(studentDetails.getFirstName());
        student.setLastName(studentDetails.getLastName());
        student.setPhone(studentDetails.getPhone());
        student.setUpdatedAt(LocalDate.now());
        
        return studentRepository.save(student);
    }
    
    public void deleteStudent(String id) {
        studentRepository.deleteById(id);
    }
    
    public Student getStudent(String id) {
        return studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
    }
    
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
    
    public List<Student> getStudentsByGroup(String group) {
        return studentRepository.findByGroup(group);
    }
    
    public List<Student> getStudentsByCurator(String curatorId) {
        return studentRepository.findByCuratorId(curatorId);
    }
}
```

#### 3.4 Controller

```java
// src/main/java/com/zerdeli/education/controller/StudentController.java
package com.zerdeli.education.controller;

import com.zerdeli.education.model.Student;
import com.zerdeli.education.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {
    
    @Autowired
    private StudentService studentService;
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('DIRECTOR')")
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        Student newStudent = studentService.createStudent(student);
        return new ResponseEntity<>(newStudent, HttpStatus.CREATED);
    }
    
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'DIRECTOR', 'CURATOR', 'TEACHER')")
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> students = studentService.getAllStudents();
        return new ResponseEntity<>(students, HttpStatus.OK);
    }
    
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'DIRECTOR', 'CURATOR', 'TEACHER', 'STUDENT')")
    public ResponseEntity<Student> getStudent(@PathVariable String id) {
        Student student = studentService.getStudent(id);
        return new ResponseEntity<>(student, HttpStatus.OK);
    }
    
    @GetMapping("/group/{group}")
    @PreAuthorize("hasAnyRole('ADMIN', 'DIRECTOR', 'CURATOR')")
    public ResponseEntity<List<Student>> getStudentsByGroup(@PathVariable String group) {
        List<Student> students = studentService.getStudentsByGroup(group);
        return new ResponseEntity<>(students, HttpStatus.OK);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DIRECTOR')")
    public ResponseEntity<Student> updateStudent(@PathVariable String id, @RequestBody Student studentDetails) {
        Student updatedStudent = studentService.updateStudent(id, studentDetails);
        return new ResponseEntity<>(updatedStudent, HttpStatus.OK);
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DIRECTOR')")
    public ResponseEntity<?> deleteStudent(@PathVariable String id) {
        studentService.deleteStudent(id);
        return new ResponseEntity<>("Student deleted successfully", HttpStatus.NO_CONTENT);
    }
}
```

#### 3.5 Security Config (JWT)

```java
// src/main/java/com/zerdeli/education/config/SecurityConfig.java
package com.zerdeli.education.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.method.configuration.EnableGlobalMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableGlobalMethodSecurity(prePostEnabled = true)
public class SecurityConfig {
    
    @Autowired
    private UserDetailsService userDetailsService;
    
    @Autowired
    private JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;
    
    @Bean
    public JwtAuthenticationFilter jwtAuthenticationFilter() {
        return new JwtAuthenticationFilter();
    }
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
    
    @Bean
    public AuthenticationManager authenticationManager(HttpSecurity http) throws Exception {
        return http.getSharedObject(AuthenticationManagerBuilder.class)
            .userDetailsService(userDetailsService)
            .passwordEncoder(passwordEncoder())
            .and()
            .build();
    }
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http.csrf()
                .disable()
            .exceptionHandling()
                .authenticationEntryPoint(jwtAuthenticationEntryPoint)
                .and()
            .sessionManagement()
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                .and()
            .authorizeHttpRequests()
                .requestMatchers("/api/v1/auth/**").permitAll()
                .anyRequest().authenticated();
        
        http.addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);
        
        return http.build();
    }
}
```

### Phase 4: Подключить Frontend к Backend

#### 4.1 Создать API client

```typescript
// src/app/api/client.ts
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwtToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
```

#### 4.2 Создать API hooks

```typescript
// src/app/api/hooks/useStudents.ts
import { useState, useEffect } from 'react';
import apiClient from '../client';

export function useStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await apiClient.get('/students');
        setStudents(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  return { students, loading, error };
}
```

#### 4.3 Обновить компоненты

```typescript
// src/app/components/dashboard/AllStudents.tsx (BEFORE)
import { mockStudents } from '../../data/mockData';

export function AllStudents() {
  const [students, setStudents] = useState(mockStudents);
  // ...
}

// src/app/components/dashboard/AllStudents.tsx (AFTER)
import { useStudents } from '../../api/hooks/useStudents';

export function AllStudents() {
  const { students, loading, error } = useStudents();
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading students</div>;
  
  return (
    // Используем students с сервера
  );
}
```

### Phase 5: Docker & Deployment

#### 5.1 Dockerfile для Backend

```dockerfile
# Dockerfile
FROM openjdk:17-jdk-slim as builder

WORKDIR /app
COPY . .
RUN apt-get update && apt-get install -y maven
RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
```

#### 5.2 docker-compose.yml

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    container_name: zerdeli-mongodb
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password
    volumes:
      - mongodb_data:/data/db

  backend:
    build: ./backend
    container_name: zerdeli-backend
    ports:
      - "8080:8080"
    environment:
      SPRING_DATA_MONGODB_URI: mongodb://admin:password@mongodb:27017/zerdeli?authSource=admin
      JWT_SECRET: your_jwt_secret_key_here
    depends_on:
      - mongodb
    volumes:
      - ./backend:/app

  frontend:
    build: ./frontend
    container_name: zerdeli-frontend
    ports:
      - "5173:5173"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

### Phase 6: Инициализация БД

```java
// src/main/java/com/zerdeli/education/init/DataInitializer.java
@Component
public class DataInitializer implements CommandLineRunner {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private StudentRepository studentRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Создать default администратора
        User admin = new User();
        admin.setEmail("admin@zerdeli.kz");
        admin.setPasswordHash(passwordEncoder.encode("admin123"));
        admin.setFirstName("Админ");
        admin.setLastName("Системы");
        admin.setRole("ADMIN");
        admin.setStatus("ACTIVE");
        userRepository.save(admin);
        
        // Загрузить students из mockData...
    }
}
```

---

## 🎓 Структурированный гайд по реализации

### Неделя 1: Setup Backend инфраструктуры

**День 1-2: MongoDB + Docker**
- [ ] Поднять MongoDB локально или на MongoDB Atlas
- [ ] Настроить Docker образ для MongoDB
- [ ] Написать скрипты инициализации БД
- [ ] Создать коллекции и индексы

**День 3-4: Spring Boot Setup**
- [ ] Создать Spring Boot проект через start.spring.io
- [ ] Добавить зависимости (Spring Data MongoDB, Security, Validation)
- [ ] Настроить application.properties для подключения к MongoDB
- [ ] Установить Postman для тестирования API

**День 5: Базовые Entity классы**
- [ ] Создать User, Student, Professor, Course entity
- [ ] Аннотировать @Document, @DBRef, @Field
- [ ] Создать Enum классы для Role, Status
- [ ] Создать DTO классы для API responses

### Неделя 2-3: API разработка

**Student API**
- [ ] StudentRepository (найти по email, group, curator)
- [ ] StudentService (CRUD операции)
- [ ] StudentController (GET, POST, PUT, DELETE)
- [ ] Добавить @PreAuthorize аннотации
- [ ] Написать unit тесты

**Course API**
- [ ] CourseRepository
- [ ] CourseService
- [ ] CourseController
- [ ] Операции: создание, обновление студентов в курсе, сч ета

**Professor API**
- [ ] ProfessorRepository
- [ ] ProfessorService (distinguish TEACHER vs CURATOR)
- [ ] ProfessorController

**Attendance & Score APIs**
- [ ] AttendanceRepository, AttendanceService, AttendanceController
- [ ] ScoreRepository, ScoreService, ScoreController
- [ ] Bulk operations для отслеживания посещаемости

### Неделя 4: Authentication & Authorization

**JWT Implementation**
- [ ] JwtTokenProvider (генерация и валидация токенов)
- [ ] JwtAuthenticationFilter (фильтр для каждого запроса)
- [ ] AuthService (login, register, refresh token)
- [ ] AuthController (/auth/login, /auth/register)
- [ ] UserDetailsService implementation

**RBAC настройка**
- [ ] @PreAuthorize("hasRole('ADMIN')") для чувствительных операций
- [ ] @PreAuthorize("hasAnyRole('ADMIN', 'CURATOR')") для general access
- [ ] Global exception handler для 403 Forbidden

### Неделя 5: Frontend Integration

**API Client Setup**
- [ ] Создать axios instance с JWT interceptor
- [ ] Создать custom hooks для каждого ресурса (useStudents, useCourses)
- [ ] Добавить error handling и loading states

**Update Components**
- [ ] AllStudents → fetch с сервера вместо mockData
- [ ] AllCourses → fetch с сервера
- [ ] StudentProfile → real data
- [ ] Attendance, ScoreInput → save на сервер

**Authentication**
- [ ] Update AuthContext для использования backend
- [ ] Store JWT в localStorage
- [ ] Private routes protection
- [ ] Logout → clear token

### Неделя 6: Testing & Deployment

**Testing**
- [ ] Unit тесты для Service классов
- [ ] Integration тесты для Controllers
- [ ] Frontend E2E тесты (Playwright/Cypress)

**Deployment**
- [ ] Настроить CI/CD (GitHub Actions, Jenkins)
- [ ] Docker образы для frontend & backend
- [ ] Развернуть на Heroku / AWS / DigitalOcean

---

## 📊 Оценка проекта & Рекомендации

### ✅ Сильные стороны

1. **Чистая архитектура UI**
   - Хороший дизайн (взят из Figma)
   - Разделение по ролям в навигации
   - Приятный UX с иконками и цветами

2. **Полный Frontend**
   - Все основные страницы реализованы
   - Использованы современные tech stack (Vite, React, Tailwind)
   - Компоненты хорошо структурированы

3. **TypeScript**
   - Полная типизация
   - Меньше runtime ошибок
   - Лучшая IDE support

4. **Таской UI компоненты (shadcn/ui)**
   - Accessible компоненты
   - Consistent styling
   - Radix UI под капотом

### ❌ Основные минусы

| Проблема | Серьезность | Причина | Решение |
|----------|-----------|---------|--------|
| **Нет Backend API** | 🔴 Критична | Mock данные теряются при refresh | Реализовать Spring Boot API |
| **Нет базы данных** | 🔴 Критична | Нельзя сохранить данные | MongoDB + Spring Data |
| **Mock аутентификация** | 🔴 Критична | Любой может войти | JWT + Spring Security |
| **Нет персистентности** | 🔴 Критична | Все изменения теряются | Backend с БД |
| **Нет валидации форм** | 🟡 Важна | Можно отправить плохие данные | React Hook Form + Backend validation |
| **Нет обработки ошибок** | 🟡 Важна | Пользователь не знает о проблеме | Global error handler + toasts |
| **Отсутствует тестирование** | 🟡 Важна | Нет confidence при изменениях | Unit + Integration + E2E тесты |
| **CORS не настроен** | 🟡 Важна | Frontend не может вызвать backend | Настроить CORS в Spring |
| **Нет логирования ошибок** | 🟠 Средня | Сложно отладить production issues | Логирование на backend + frontend |
| **Нет rate limiting** | 🟠 Средня | Возможны DDoS атаки | Настроить в Spring Security |
| **Нет документации API** | 🟠 Средня | Разработчики не знают endpoints | Swagger / OpenAPI документация |
| **Hardcoded роли в UI** | 🟠 Средня | Сложно менять права доступа | Динамическое управление ролями |

### 📈 Roadmap по улучшению

#### Критические (Sprint 1-2)
- [ ] Backend API с Spring Boot ✓ (описано выше)
- [ ] MongoDB база данных ✓ (описано выше)
- [ ] JWT аутентификация
- [ ] Сохранение данных (CRUD операции)

#### Важны (Sprint 3-4)
- [ ] Валидация на frontend + backend
- [ ] Обработка ошибок и validation messages
- [ ] CORS + Security headers
- [ ] Unit тесты для service слоя
- [ ] Swagger документация API

#### Желательны (Sprint 5-6)
- [ ] E2E тесты (Cypress/Playwright)
- [ ] Логирование (SLF4J + Logback)
- [ ] Rate limiting
- [ ] Кэширование (Redis)
- [ ] Background jobs (Quartz)

#### Nice to have (Sprint 7+)
- [ ] WebSocket для real-time обновлений
- [ ] File upload для документов
- [ ] Export в PDF/Excel
- [ ] Dashboard с аналитикой
- [ ] Email уведомления
- [ ] SMS оповещения

### 🚀 Performance рекомендации

```java
// 1. MongoDB индексы для частых queries
db.students.createIndex({ "group": 1 })
db.students.createIndex({ "email": 1 })
db.students.createIndex({ "curator": 1 })

// 2. Пагинация
@GetMapping
public ResponseEntity<Page<Student>> getAllStudents(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "20") int size
) {
    return studentService.getAllStudents(PageRequest.of(page, size));
}

// 3. Проекции для больших документов
db.students.find({}, { firstName: 1, lastName: 1, email: 1 })

// 4. Кэширование
@Cacheable("students")
public List<Student> getAllStudents() { ... }
```

### 🔒 Security рекомендации

```java
// 1. Валидация input
@Validated
public class StudentController {
    @PostMapping
    public Student createStudent(@Valid @RequestBody StudentDTO dto) { ... }
}

// 2. SQL Injection защита (MongoDB Injection)
// ✅ ПРАВИЛЬНО: Использовать параметризованные queries
studentRepository.findByEmail(email);

// ❌ НЕПРАВИЛЬНО: Строить queries руками
new Query().with(new BasicQuery("{email: '" + email + "'}"))

// 3. Rate limiting
@RateLimiter(value = 100, per = "minute")
@GetMapping
public List<Student> getAllStudents() { ... }

// 4. Audit logging
@Document(collection = "audit_logs")
public class AuditLog {
    private String userId;
    private String action;      // CREATE, UPDATE, DELETE
    private String resource;    // STUDENT, COURSE, etc
    private LocalDateTime timestamp;
}
```

### 📡 API Design рекомендации

```
Endpoints должны быть RESTful:

GET    /api/v1/students              # Список всех
GET    /api/v1/students/{id}         # Один студент
POST   /api/v1/students              # Создать
PUT    /api/v1/students/{id}         # Обновить
DELETE /api/v1/students/{id}         # Удалить
GET    /api/v1/students/{id}/courses # Курсы студента
GET    /api/v1/students/group/{name} # По группе
GET    /api/v1/students?page=0&size=20 # С пагинацией

Response format:
{
  "success": true,
  "data": { ... },
  "error": null,
  "timestamp": "2025-03-20T10:30:00Z"
}

Error response:
{
  "success": false,
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": { ... }
  }
}
```

---

## 📞 Резюме

### Текущее состояние
- ✅ Frontend UI 100% (React + TypeScript + Tailwind)
- ✅ RBAC система в UI
- ✅ Mock данные для всех ролей
- ❌ Backend API 0%
- ❌ Реальная аутентификация 0%
- ❌ Кластер 0%

### Для production нужно
1. **Backend** (4-6 недель разработки)
   - Spring Boot API controllers
   - MongoDB with proper schemas
   - JWT authentication & Spring Security
   - Validation, error handling, logging

2. **Testing** (2-3 недели)
   - Unit tests (JUnit, Mockito)
   - Integration tests
   - E2E tests (Cypress)
   - Performance testing

3. **DevOps** (1-2 недели)
   - Docker containers
   - CI/CD pipeline
   - Monitoring & logging
   - Load balancing

4. **Security** (1 неделя)
   - HTTPS/SSL
   - Rate limiting
   - Input validation
   - Audit logging

**Общее время до продакшена: 8-12 недель**

---

## 🔗 Полезные ссылки

- Spring Boot Documentation: https://spring.io/projects/spring-boot
- MongoDB Manual: https://docs.mongodb.com/manual/
- Spring Data MongoDB: https://spring.io/projects/spring-data-mongodb
- Spring Security: https://spring.io/projects/spring-security
- JWT (jwt.io): https://jwt.io/
- React Documentation: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/
- shadcn/ui: https://ui.shadcn.com/

---

## 📝 Версия проекта

- **Версия**: 0.1.0 (Frontend Prototype)
- **Последнее обновление**: 2025-04-05
- **Статус**: 🟡 Development / Frontend Complete
- **Требуется**: Backend implementation

---

## 📄 Running the code (Текущее состояние)

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev server
npm run dev

# 3. Открыть в браузере
http://localhost:5173

# 4. Login с любыми данными (mock)
# Выберите роль: admin / curator / teacher / student
```

---

## 📄 License

MIT License - feel free to use this project for educational purposes.
