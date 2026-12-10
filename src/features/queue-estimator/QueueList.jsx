// Feature: Queue Estimator - owner 2411193
// Displays the current queue and estimated waiting time.

export default function QueueList({ openOrders, estimatedWait }) {
  return (
    <section className="queue-list">
      <h3>Queue Information</h3>

      <p>
        Open orders: <strong>{openOrders.length}</strong>
      </p>

      <p>
        Estimated waiting time: <strong>About {estimatedWait} minutes</strong>
      </p>
    </section>
  );
}