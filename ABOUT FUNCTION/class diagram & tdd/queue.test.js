const Queue = require('./queue');

test('Add patients to the queue', () => {
  const q = new Queue();
  q.addToQueue('P001');
  q.addToQueue('P002');

  const queueList = q.viewQueue();
  expect(queueList.length).toBe(2);
  expect(queueList[0]).toBe('P001');
});

test('Get the next patient from the queue', () => {
  const q = new Queue();
  q.addToQueue('P001');
  q.addToQueue('P002');

  const first = q.nextPatient();
  expect(first).toBe('P001');
  expect(q.viewQueue().length).toBe(1);
  expect(q.viewQueue()[0]).toBe('P002');
});

test('Return null if no patients are in queue', () => {
  const q = new Queue();
  const next = q.nextPatient();
  expect(next).toBeNull();
});
