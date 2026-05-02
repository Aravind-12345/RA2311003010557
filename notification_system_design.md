# Stage 1 — Notification System Design

## 📌 Problem Statement

Users are receiving a large number of notifications and are unable to track important updates. The goal is to implement a Priority Inbox that displays the top 10 most important notifications based on type and recency.

---

## 🧠 Approach

### 1. Fetch Notifications

Notifications are fetched using the provided protected API endpoint. Authorization is handled using a Bearer Token.

---

### 2. Priority Calculation

Each notification is assigned a priority score based on:

#### a) Type Weight

* Placement → 3 (highest priority)
* Result → 2
* Event → 1 (lowest priority)

#### b) Recency

* More recent notifications are given higher importance using timestamps.

---

### 3. Priority Score Formula

Priority Score is calculated as:

priority = (weight × large_constant) + timestamp

This ensures that:

* Type importance dominates
* Recency is used to break ties

---

### 4. Sorting

All notifications are sorted in descending order of priority score.

---

### 5. Top 10 Selection

After sorting, the top 10 notifications are selected and displayed.

---

## ⚡ Efficient Approach for Continuous Updates

Since new notifications arrive continuously, recalculating the entire list is inefficient.

### ✅ Solution: Min Heap (Priority Queue)

* Maintain a Min Heap of size 10
* For each new notification:

  * If heap size < 10 → insert
  * Else:

    * Compare with smallest element
    * Replace if higher priority

### 📊 Complexity:

* Time: O(log 10) ≈ constant
* Space: O(10)

---

## 🪵 Logging Strategy

A centralized logging middleware is used throughout the application.

### Logging includes:

* API request start and success
* Priority calculation steps
* Error handling

This improves:

* Debugging
* Monitoring
* Maintainability

---

## 🚀 Conclusion

The system efficiently prioritizes notifications using a combination of type-based weighting and recency. The use of a Min Heap ensures scalability for real-time updates, while structured logging ensures robustness and traceability.
