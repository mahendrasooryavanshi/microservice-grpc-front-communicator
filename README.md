# Dynamic Signup Form – Next.js (App Router) + Material UI + React Hook Form

This project is part of the **Revest Solutions – Senior Full Stack Developer Assignment**.  
The application demonstrates dynamic UI rendering, validation, local persistence, and responsive Material UI design using **Next.js (App Router)**.

---

## 🚀 Project Overview

This application allows users to fill a **Signup Form** where fields are **generated dynamically based on JSON configuration**.

### Key Features

- ✅ Dynamic form fields (TEXT, LIST, RADIO)
- ✅ JSON-driven UI — change JSON → UI changes instantly
- ✅ Form validation using **React Hook Form**
- ✅ Responsive UI using **Material UI**
- ✅ Data persistence using **localStorage**
- ✅ Modern page design (card layout, table view, shadows, animations)
- ✅ Submissions listing page (`/submissions`)
- ✅ Fully modular and scalable architecture

---

## 🧩 Tech Stack

- **Next.js 14 (App Router)**
- **React 18**
- **Material UI v5**
- **React Hook Form**
- **TypeScript**
- **LocalStorage API**

---

## 📁 Project Structure

src/
app/
page.tsx → Homepage
layout.tsx → Global layout wrapper
signup/
page.tsx → Signup form page
submissions/
page.tsx → Displays saved form submissions
components/
form/
DynamicForm.tsx → Main form handler
FieldRenderer.tsx → Decides which component to render
fields/
TextFieldComponent.tsx
ListFieldComponent.tsx
RadioFieldComponent.tsx
hooks/
useDynamicForm.ts → React Hook Form wrapper
utils/
jsonFormData.ts → JSON configuration for form fields
styles/
globals.css → Global styling

---

## 🧠 How Dynamic Rendering Works

The form reads configuration from:
src/utils/jsonFormData.ts

Example JSON:

```json
{
  "data": [
    {
      "id": 1,
      "name": "Full Name",
      "fieldType": "TEXT",
      "minLength": 1,
      "maxLength": 100,
      "defaultValue": "John Doe",
      "required": true
    },
    {
      "id": 6,
      "name": "Gender",
      "fieldType": "LIST",
      "defaultValue": "Male",
      "required": true,
      "listOfValues1": ["Male", "Female", "Others"]
    }
  ]
}


Change "fieldType" or "name" or "required" → the UI updates automatically.

📝 Validations

Runs through React Hook Form

Rules:
✔ Required
✔ Min/Max length
✔ Field type validation
✔ Dropdown/radio selection validation

Error messages are displayed under each field using Material UI.

💾 Data Persistence (localStorage)

When users submit the form:

{
  "id": "timestamp",
  "data": {
    "Full Name": "John",
    "Email": "test@mail.com",
    "Gender": "Male"
  },
  "createdAt": "timestamp"
}


It is saved into:

localStorage["signupSubmissions"]

📊 Submissions Page (/submissions)

Displays all saved form submissions

Uses Material UI Table

Fully responsive

Highlights fields using Chips

Clean dashboard-like layout
```
