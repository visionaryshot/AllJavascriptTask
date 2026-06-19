
class Queue {
  constructor() {
    this.queue = [];
  }

  addToQueue(patientId) {
    this.queue.push(patientId);
  }

  nextPatient() {
    if (this.queue.length === 0) return null;


    const first = this.queue[0];
    for (let count = 0; count < this.queue.length - 1; count++) {
      this.queue[count] = this.queue[count + 1];
    }
    this.queue.pop();
    return first;
  }

  viewQueue() {
    return this.queue;
  }

  queueLength() {
    return this.queue.length;
  }
}

module.exports = Queue;
