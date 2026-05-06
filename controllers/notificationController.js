const {
    getAllNotifications,
    createNotification,
    markNotificationAsRead,
    deleteNotificationById,
    getNotificationsByType,
    getUnreadNotifications,
    getPriorityNotifications,
    getTopNotifications
} = require('../services/notificationService');

// GET ALL NOTIFICATIONS
const getNotifications = (req, res) => {

    const notifications = getAllNotifications();

    res.json(notifications);
};

// CREATE NOTIFICATION
const addNotification = (req, res) => {

    const { type, message } = req.body;

    const newNotification =
        createNotification(type, message);

    res.status(201).json({
        message: "Notification Added",
        data: newNotification
    });
};

// MARK NOTIFICATION AS READ
const updateNotification = (req, res) => {

    const id = parseInt(req.params.id);

    const updatedNotification =
        markNotificationAsRead(id);

    if (!updatedNotification) {
        return res.status(404).json({
            message: "Notification not found"
        });
    }

    res.json({
        message: "Notification marked as read",
        data: updatedNotification
    });
};

// DELETE NOTIFICATION
const deleteNotification = (req, res) => {

    const id = parseInt(req.params.id);

    const deletedNotification =
        deleteNotificationById(id);

    if (!deletedNotification) {
        return res.status(404).json({
            message: "Notification not found"
        });
    }

    res.json({
        message: "Notification deleted",
        data: deletedNotification
    });
};

// FILTER NOTIFICATIONS BY TYPE
const filterNotifications = (req, res) => {

    const type = req.params.type;

    const filteredNotifications =
        getNotificationsByType(type);

    res.json(filteredNotifications);
};

// GET UNREAD NOTIFICATIONS
const unreadNotifications = (req, res) => {

    const unread =
        getUnreadNotifications();

    res.json(unread);
};

// GET PRIORITY NOTIFICATIONS
const priorityNotifications = (req, res) => {

    const priority =
        getPriorityNotifications();

    res.json(priority);
};

// GET TOP N NOTIFICATIONS
const topNotifications = (req, res) => {

    const n = parseInt(req.query.n) || 10;

    const top =
        getTopNotifications(n);

    res.json(top);
};

module.exports = {
    getNotifications,
    addNotification,
    updateNotification,
    deleteNotification,
    filterNotifications,
    unreadNotifications,
    priorityNotifications,
    topNotifications
};





