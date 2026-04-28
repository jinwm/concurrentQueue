class ConcurrentQueue {
  constructor(options = {}) {
    this.concurrency = Math.max(1, options.concurrency || 6);
    this.queue = [];
    this.activeCount = 0;
    this.maxQueueLength = options.maxQueueLength || Infinity;
  }

  run(task) {
    return new Promise((resolve, reject) => {
      if (this.queue.length >= this.maxQueueLength) {
        return reject(new Error('Queue is full'));
      }

      this.queue.push({
        task,
        resolve,
        reject,
      });
      this.next();
    });
  }

  next() {
    if (this.queue.length === 0 || this.activeCount >= this.concurrency) {
      return;
    }

    const item = this.queue.shift();
    this.activeCount++;

    Promise.resolve(item.task())
      .then((result) => {
        item.resolve(result);
      })
      .catch((err) => {
        item.reject(err);
      })
      .finally(() => {
        this.activeCount--;
        this.next();
      });
  }

  get status() {
    return {
      queueLength: this.queue.length,
      activeCount: this.activeCount,
      concurrency: this.concurrency,
      maxQueueLength: this.maxQueueLength,
    };
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConcurrentQueue;
  module.exports.default = ConcurrentQueue;
}