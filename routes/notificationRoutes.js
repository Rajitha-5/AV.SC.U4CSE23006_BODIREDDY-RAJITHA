const express = require('express');

const router = express.Router();

const {
    getNotifications,
    addNotification,
    updateNotification,
    deleteNotification,
    filterNotifications,
    unreadNotifications,
    priorityNotifications,
    topNotifications
} = require('../controllers/notificationController');

// GET ALL NOTIFICATIONS
router.get('/notifications', getNotifications);

// CREATE NOTIFICATION
router.post('/notifications', addNotification);

// MARK NOTIFICATION AS READ
router.put('/notifications/:id', updateNotification);

// DELETE NOTIFICATION
router.delete('/notifications/:id', deleteNotification);

// FILTER NOTIFICATIONS BY TYPE
router.get('/notifications/type/:type', filterNotifications);

// GET UNREAD NOTIFICATIONS
router.get('/notifications/unread', unreadNotifications);

// GET PRIORITY NOTIFICATIONS
router.get('/notifications/priority', priorityNotifications);

// GET TOP N NOTIFICATIONS
router.get('/notifications/top', topNotifications);

module.exports = router;








