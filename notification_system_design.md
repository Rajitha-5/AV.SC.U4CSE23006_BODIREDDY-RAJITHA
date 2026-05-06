# Notification System Design

---

# Stage 1

## REST API Design

### GET Notifications

Endpoint:
GET /notifications

Response:

```json
[
  {
    "id": 1,
    "type": "Placement",
    "message": "Amazon Hiring",
    "isRead": false
  }
]
```

---

### CREATE Notification

Endpoint:
POST /notifications

Request:

```json
{
  "type": "Placement",
  "message": "Amazon Hiring"
}
```

Response:

```json
{
  "message": "Notification Added"
}
```

---

### UPDATE Notification

Endpoint:
PUT /notifications/:id

Purpose:
Marks a notification as read.

---

### DELETE Notification

Endpoint:
DELETE /notifications/:id

Purpose:
Deletes a notification using notification ID.

---

## Real-Time Notifications

Real-time notifications can be implemented using:

- WebSockets
- Socket.IO
- Push Notifications

Using Socket.IO, the server can instantly send notifications to connected users without refreshing the page.

### Example Flow

1. User connects to server
2. Server stores active connection
3. New notification created
4. Server pushes notification instantly to users

---

# Stage 2

## Database Design

Suggested Databases:

- PostgreSQL
- MySQL

## Table Schema

| Column Name | Data Type |
| ------------ | ---------- |
| id           | INTEGER    |
| type         | VARCHAR    |
| message      | TEXT       |
| isRead       | BOOLEAN    |
| timestamp    | DATETIME   |

## Problems with Large Data

- Slow queries
- High database load
- Increased memory usage

## Solutions

- Add indexing
- Use pagination
- Archive old notifications
- Optimize queries

---

# Stage 3

## Query Optimization

Original Query:

```sql
SELECT * FROM notifications
WHERE studentID = 1042 AND isRead = false
ORDER BY createdAt DESC;
```

## Problems

- Full table scan
- Slow sorting
- Increased database load

## Optimized Solution

Add indexing:

```sql
CREATE INDEX idx_student_read
ON notifications(studentID, isRead, createdAt);
```

## Complexity

- Before Optimization: O(n)
- After Optimization: O(log n)

---

# Stage 4

## Improving Performance

Problems:

- Notifications fetched on every page load
- High DB traffic
- Slow response time

## Solutions

- Redis caching
- Pagination
- Lazy loading
- API rate limiting

## Trade-Offs

| Solution      | Advantage      | Disadvantage     |
| ------------- | -------------- | ---------------- |
| Redis Cache   | Faster loading | Extra memory     |
| Pagination    | Reduced load   | More API calls   |
| Lazy Loading  | Faster UI      | Additional logic |
| Rate Limiting | Prevent abuse  | User restrictions|

---

# Stage 5

## Bulk Notification System

Problems in Existing System

- Sequential processing
- Slow execution
- Failure handling issues

## Improved Solution

- Use asynchronous processing
- Use message queues
- Retry failed notifications

## Suggested Technologies

- RabbitMQ
- Kafka
- Bull Queue

## Benefits

- Faster notification delivery
- Better scalability
- Reliable retry mechanism
- Improved performance

---

# Stage 6

## Priority Notification System

Priority Order:

1. Placement
2. Result
3. Event

## Sorting Logic

Notifications are sorted based on:

- Priority
- Timestamp

## Algorithm

1. Assign weights to notification types
2. Sort notifications by priority
3. Sort latest notifications first
4. Return top N notifications

## Complexity

Sorting Complexity:

O(n log n)

## Implemented Features

- Priority notifications
- Top notifications
- Unread notifications
- Filter notifications
- CRUD operations

---

# Conclusion

The Notification Management Backend System was successfully implemented using Node.js and Express.js with modular architecture.

The system supports:

- CRUD APIs
- Priority notifications
- Filtering
- Unread notifications
- Top notifications
- Scalable backend structure

The project is designed for scalability, performance, and maintainability.






