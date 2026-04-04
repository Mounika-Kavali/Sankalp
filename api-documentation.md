# HRMS Web Application API Documentation

## Table of Contents

1. [Introduction](#introduction)
2. [Base URL](#base-url)
3. [Authentication](#authentication)
4. [Error Handling](#error-handling)
5. [API Endpoints](#api-endpoints)
   - [Admin APIs](#admin-apis)
   - [Employee APIs](#employee-apis)
   - [Appraisal APIs](#appraisal-apis)
   - [Objective APIs](#objective-apis)
   - [Event APIs](#event-apis)
6. [Data Models](#data-models)
7. [Rate Limiting](#rate-limiting)
8. [Versioning](#versioning)

## Introduction

This document provides detailed information about the APIs used by the HRMS web application. These APIs enable the frontend to communicate with the backend services for various HR management functions.

## Base URL

All API endpoints are relative to the base URL:

```
${VITE_API_URL}
```

The base URL is configured in the `.env` file as `VITE_API_URL`.

## Authentication

All API requests (except for public endpoints) require authentication using a JWT token. The token is obtained during the login process via Microsoft Azure AD.

### Headers

```
Authorization: Bearer <token>
Content-Type: application/json
```

## Error Handling

The API uses standard HTTP status codes to indicate the success or failure of requests:

- `200 OK`: The request was successful
- `201 Created`: The resource was successfully created
- `400 Bad Request`: The request was invalid or cannot be served
- `401 Unauthorized`: Authentication failed or token expired
- `403 Forbidden`: The authenticated user does not have permission to access the requested resource
- `404 Not Found`: The requested resource does not exist
- `500 Internal Server Error`: An error occurred on the server

### Error Response Format

```json
{
  "status": "error",
  "code": 400,
  "message": "Invalid request parameters",
  "details": {
    "field": "email",
    "error": "Invalid email format"
  }
}
```

## API Endpoints

### Admin APIs

#### Get Employee Details

```
GET /admin/employee-details
```

Returns a list of all employees with their details.

**Query Parameters:**

- `page` (optional): Page number for pagination (default: 1)
- `limit` (optional): Number of records per page (default: 10)
- `search` (optional): Search term for filtering employees
- `sortBy` (optional): Field to sort by (e.g., "name", "department")
- `sortOrder` (optional): Sort order ("asc" or "desc")

**Response:**

```json
{
  "status": "success",
  "data": {
    "employees": [
      {
        "id": "1",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "department": "Engineering",
        "position": "Software Engineer",
        "managerId": "2",
        "joiningDate": "2022-01-15"
      },
      // More employees...
    ],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 10,
      "pages": 10
    }
  }
}
```

#### Get Performance Overview

```
GET /admin/performance-overview
```

Returns performance metrics for all employees.

**Query Parameters:**

- `managerId` (optional): Filter by manager ID
- `department` (optional): Filter by department
- `period` (optional): Performance period (e.g., "current", "previous")

**Response:**

```json
{
  "status": "success",
  "data": {
    "employees": [
      {
        "id": "1",
        "name": "John Doe",
        "department": "Engineering",
        "position": "Software Engineer",
        "managerId": "2",
        "performanceScore": 85,
        "goalCompletion": 75,
        "status": "On Track"
      },
      // More employees...
    ]
  }
}
```

#### Export to Excel

```
GET /admin/export-to-excel
```

Exports employee data to Excel format.

**Query Parameters:**

- `type` (required): Type of export (e.g., "employees", "performance")
- `filters` (optional): JSON string of filters to apply

**Response:**

Binary file (Excel format) with appropriate headers for download.

### Employee APIs

#### Get Employee Details

```
GET /employee/details/:employeeId
```

Returns details for a specific employee.

**Path Parameters:**

- `employeeId` (required): ID of the employee

**Response:**

```json
{
  "status": "success",
  "data": {
    "id": "1",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "department": "Engineering",
    "position": "Software Engineer",
    "managerId": "2",
    "manager": "Jane Smith",
    "joiningDate": "2022-01-15",
    "contactDetails": {
      "phone": "+1234567890",
      "address": "123 Main St, City, Country"
    },
    "personalDetails": {
      "dateOfBirth": "1990-05-15",
      "gender": "Male"
    }
  }
}
```

#### Get Employee Tickets

```
GET /employee/tickets/:employeeId
```

Returns tickets or tasks assigned to a specific employee.

**Path Parameters:**

- `employeeId` (required): ID of the employee

**Query Parameters:**

- `status` (optional): Filter by ticket status (e.g., "open", "closed")
- `priority` (optional): Filter by priority (e.g., "high", "medium", "low")

**Response:**

```json
{
  "status": "success",
  "data": {
    "tickets": [
      {
        "id": "T-001",
        "title": "Complete performance review",
        "description": "Complete Q2 performance review for team members",
        "status": "open",
        "priority": "high",
        "dueDate": "2023-06-30"
      },
      // More tickets...
    ]
  }
}
```

### Appraisal APIs

#### Submit Appraisal

```
POST /appraisal/submit
```

Submits an appraisal for an employee.

**Request Body:**

```json
{
  "employeeId": "1",
  "appraiserId": "2",
  "cycleId": "C-2023-Q2",
  "ratings": [
    {
      "criteriaId": "CR-001",
      "score": 4,
      "comment": "Excellent performance in project delivery"
    },
    // More ratings...
  ],
  "overallComment": "John has shown exceptional performance this quarter."
}
```

**Response:**

```json
{
  "status": "success",
  "data": {
    "id": "APR-001",
    "message": "Appraisal submitted successfully"
  }
}
```

#### Get Appraisal Comments

```
GET /appraisal/comments/:appraisalId
```

Returns comments for a specific appraisal.

**Path Parameters:**

- `appraisalId` (required): ID of the appraisal

**Response:**

```json
{
  "status": "success",
  "data": {
    "comments": [
      {
        "id": "C-001",
        "userId": "2",
        "userName": "Jane Smith",
        "text": "Great improvement in technical skills",
        "timestamp": "2023-06-15T10:30:00Z"
      },
      // More comments...
    ]
  }
}
```

#### Share Appraisal

```
POST /appraisal/share
```

Shares an appraisal with specified users.

**Request Body:**

```json
{
  "appraisalId": "APR-001",
  "shareWith": ["3", "4", "5"],
  "message": "Please review John's performance appraisal",
  "permissions": "read-only"
}
```

**Response:**

```json
{
  "status": "success",
  "data": {
    "message": "Appraisal shared successfully",
    "sharedWith": ["3", "4", "5"]
  }
}
```

### Objective APIs

#### Get Objectives

```
GET /objectives/:employeeId
```

Returns objectives for a specific employee.

**Path Parameters:**

- `employeeId` (required): ID of the employee

**Query Parameters:**

- `cycleId` (optional): Filter by cycle ID
- `status` (optional): Filter by status (e.g., "active", "completed")

**Response:**

```json
{
  "status": "success",
  "data": {
    "objectives": [
      {
        "id": "OBJ-001",
        "title": "Improve code quality",
        "description": "Reduce bug rate by implementing better testing practices",
        "startDate": "2023-04-01",
        "endDate": "2023-06-30",
        "status": "active",
        "progress": 60,
        "priority": "high"
      },
      // More objectives...
    ]
  }
}
```

#### Create Objective

```
POST /objectives
```

Creates a new objective for an employee.

**Request Body:**

```json
{
  "employeeId": "1",
  "title": "Improve customer satisfaction",
  "description": "Increase customer satisfaction score by 10%",
  "startDate": "2023-07-01",
  "endDate": "2023-09-30",
  "priority": "medium",
  "cycleId": "C-2023-Q3"
}
```

**Response:**

```json
{
  "status": "success",
  "data": {
    "id": "OBJ-002",
    "message": "Objective created successfully"
  }
}
```

#### Update Objective Progress

```
PUT /objectives/:objectiveId/progress
```

Updates the progress of an objective.

**Path Parameters:**

- `objectiveId` (required): ID of the objective

**Request Body:**

```json
{
  "progress": 75,
  "comment": "Implemented new customer feedback system"
}
```

**Response:**

```json
{
  "status": "success",
  "data": {
    "message": "Objective progress updated successfully",
    "progress": 75
  }
}
```

### Event APIs

#### Get Events

```
GET /events/:employeeId
```

Returns events for a specific employee.

**Path Parameters:**

- `employeeId` (required): ID of the employee

**Query Parameters:**

- `startDate` (optional): Filter by start date
- `endDate` (optional): Filter by end date
- `type` (optional): Filter by event type (e.g., "one-on-one", "review")

**Response:**

```json
{
  "status": "success",
  "data": {
    "events": [
      {
        "id": "E-001",
        "title": "One-on-One with Manager",
        "description": "Weekly check-in meeting",
        "startTime": "2023-06-20T14:00:00Z",
        "endTime": "2023-06-20T14:30:00Z",
        "type": "one-on-one",
        "participants": ["1", "2"],
        "location": "Meeting Room 3"
      },
      // More events...
    ]
  }
}
```

#### Create Event

```
POST /events
```

Creates a new event.

**Request Body:**

```json
{
  "title": "Performance Review Discussion",
  "description": "Discuss Q2 performance review results",
  "startTime": "2023-07-05T10:00:00Z",
  "endTime": "2023-07-05T11:00:00Z",
  "type": "review",
  "participants": ["1", "2"],
  "location": "Conference Room A",
  "agenda": ["Review goals", "Discuss achievements", "Set new objectives"]
}
```

**Response:**

```json
{
  "status": "success",
  "data": {
    "id": "E-002",
    "message": "Event created successfully"
  }
}
```

#### Update Event

```
PUT /events/:eventId
```

Updates an existing event.

**Path Parameters:**

- `eventId` (required): ID of the event

**Request Body:**

```json
{
  "title": "Performance Review Discussion (Updated)",
  "startTime": "2023-07-05T11:00:00Z",
  "endTime": "2023-07-05T12:00:00Z",
  "location": "Conference Room B"
}
```

**Response:**

```json
{
  "status": "success",
  "data": {
    "message": "Event updated successfully"
  }
}
```

## Data Models

### Employee

```json
{
  "id": "string",
  "name": "string",
  "email": "string",
  "department": "string",
  "position": "string",
  "managerId": "string",
  "joiningDate": "date",
  "contactDetails": {
    "phone": "string",
    "address": "string"
  },
  "personalDetails": {
    "dateOfBirth": "date",
    "gender": "string"
  }
}
```

### Objective

```json
{
  "id": "string",
  "employeeId": "string",
  "title": "string",
  "description": "string",
  "startDate": "date",
  "endDate": "date",
  "status": "string",
  "progress": "number",
  "priority": "string",
  "cycleId": "string"
}
```

### Appraisal

```json
{
  "id": "string",
  "employeeId": "string",
  "appraiserId": "string",
  "cycleId": "string",
  "ratings": [
    {
      "criteriaId": "string",
      "score": "number",
      "comment": "string"
    }
  ],
  "overallComment": "string",
  "status": "string",
  "submissionDate": "date"
}
```

### Event

```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "startTime": "datetime",
  "endTime": "datetime",
  "type": "string",
  "participants": ["string"],
  "location": "string",
  "agenda": ["string"],
  "notes": "string",
  "createdBy": "string",
  "createdAt": "datetime"
}
```

## Rate Limiting

API requests are subject to rate limiting to prevent abuse. The current limits are:

- 100 requests per minute per user
- 1000 requests per hour per user

When a rate limit is exceeded, the API will respond with a `429 Too Many Requests` status code.

## Versioning

The API uses versioning to ensure backward compatibility. The current version is v1, which is included in the base URL.

Future versions will be accessible via a different base URL (e.g., `/api/v2/`) or through an `Accept` header.