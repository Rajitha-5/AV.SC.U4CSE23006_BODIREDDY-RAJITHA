const notifications = [
    {
        id: 1,
        type: "Placement",
        message: "Amazon Hiring",
        isRead: false,
        timestamp: "2026-05-06T10:00:00"
    },
    {
        id: 2,
        type: "Event",
        message: "Tech Fest",
        isRead: false,
        timestamp: "2026-05-06T09:00:00"
    },
    {
        id: 3,
        type: "Result",
        message: "Mid Results Published",
        isRead: false,
        timestamp: "2026-05-06T11:00:00"
    }
];

// GET ALL NOTIFICATIONS
const getAllNotifications = () => {
    return notifications;
};

// CREATE NOTIFICATION
const createNotification = (type, message) => {

    const newNotification = {
        id: notifications.length + 1,
        type,
        message,
        isRead: false,
        timestamp: new Date()
    };

    notifications.push(newNotification);

    return newNotification;
};

// MARK NOTIFICATION AS READ
const markNotificationAsRead = (id) => {

    const notification = notifications.find(
        n => n.id === id
    );

    if (!notification) {
        return null;
    }

    notification.isRead = true;

    return notification;
};

// DELETE NOTIFICATION
const deleteNotificationById = (id) => {

    const index = notifications.findIndex(
        n => n.id === id
    );

    if (index === -1) {
        return null;
    }

    const deletedNotification =
        notifications.splice(index, 1);

    return deletedNotification[0];
};

// FILTER NOTIFICATIONS BY TYPE
const getNotificationsByType = (type) => {

    return notifications.filter(
        notification => notification.type === type
    );
};

// GET UNREAD NOTIFICATIONS
const getUnreadNotifications = () => {

    return notifications.filter(
        notification => notification.isRead === false
    );
};

// GET PRIORITY NOTIFICATIONS
const getPriorityNotifications = () => {

    const priorityOrder = {
        Placement: 3,
        Result: 2,
        Event: 1
    };

    return [...notifications].sort((a, b) => {

        if (
            priorityOrder[b.type] !==
            priorityOrder[a.type]
        ) {
            return (
                priorityOrder[b.type] -
                priorityOrder[a.type]
            );
        }

        return (
            new Date(b.timestamp) -
            new Date(a.timestamp)
        );
    });
};

// GET TOP N NOTIFICATIONS
const getTopNotifications = (n) => {

    const priorityOrder = {
        Placement: 3,
        Result: 2,
        Event: 1
    };

    const sortedNotifications =
        [...notifications].sort((a, b) => {

            if (
                priorityOrder[b.type] !==
                priorityOrder[a.type]
            ) {
                return (
                    priorityOrder[b.type] -
                    priorityOrder[a.type]
                );
            }

            return (
                new Date(b.timestamp) -
                new Date(a.timestamp)
            );
        });

    return sortedNotifications.slice(0, n);
};

module.exports = {
    getAllNotifications,
    createNotification,
    markNotificationAsRead,
    deleteNotificationById,
    getNotificationsByType,
    getUnreadNotifications,
    getPriorityNotifications,
    getTopNotifications
};





