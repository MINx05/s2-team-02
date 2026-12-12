// Feature: Queue Estimator - owner 2411193
// Displays the current queue and estimated waiting time.

export default function QueueList({ openOrders, estimatedWait }) {
  const queueCount = openOrders.length;

  return (
    <section className="queue-list">
      <h3>Queue Information</h3>

      <p>
        Open orders: <strong>{queueCount}</strong>
      </p>

      {queueCount === 0 ? (
        <p>The queue is currently empty!</p>
      ) : (
        <p>There are {queueCount} orders ahead in the queue.</p>
      )}

      <p>
        Estimated waiting time:{" "}
        <strong>About {estimatedWait} minutes</strong>
      </p>
    </section>
  );
}