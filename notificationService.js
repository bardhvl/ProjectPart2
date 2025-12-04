class NotificationService {
  constructor() {
    this.subscribers = [];
  }

  subscribe(user) {
    // Attach user as an observer
    if (!this.subscribers.includes(user)) {
      this.subscribers.push(user);
      console.log(`${user.name} subscribed for notifications.`);
    } else {
      console.log(`${user.name} is already subscribed.`);
    }
  }

  unsubscribe(user) {
    // Remove user from subscribers
    this.subscribers = this.subscribers.filter(sub => sub !== user);
    console.log(`${user.name} unsubscribed from notifications.`);
  }

  notify(message) {
    // Notify all subscribers
    this.subscribers.forEach(subscriber => {
      console.log(`Notifying ${subscriber.name}: ${message}`);
    });
  }
}

module.exports = NotificationService;
