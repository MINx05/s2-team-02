// Feature: Queue Estimator - owner 2411193
// Displays the estimated waiting time for a selected shop.

import { useQueueEstimator } from "./useQueueEstimator.js";
import QueueList from "./QueueList.jsx";

export default function QueueEstimator({ shopId }) {
  const {
    openOrders,
    estimatedWait,
    loading,
    error,
  } = useQueueEstimator(shopId);

  if (loading) {
    return <p>Loading queue information...</p>;
  }

  if (error) {
    return <p>Unable to load queue information: {error}</p>;
  }

  if (!shopId) {
    return <p>Please select a shop to view its queue.</p>;
  }

  return (
    <div className="queue-estimator">
      <QueueList
        openOrders={openOrders}
        estimatedWait={estimatedWait}
      />
    </div>
  );
}