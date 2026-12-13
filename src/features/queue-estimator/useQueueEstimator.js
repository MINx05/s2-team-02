// Feature: Queue Estimator - owner 2411193
// Manages real-time queue data for the selected shop.

import { useEffect, useState } from "react";
import {
  DEFAULT_PREP_MINUTES,
  subscribeToPrepMinutes,
  subscribeToOpenOrders,
} from "./queueEstimatorService.js";
import { calculateEstimatedWait } from "./queueCalculation.js";

export function useQueueEstimator(shopId) {
  const [prepMinutes, setPrepMinutes] = useState(DEFAULT_PREP_MINUTES);
  const [openOrders, setOpenOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!shopId) {
      setOpenOrders([]);
      setPrepMinutes(DEFAULT_PREP_MINUTES);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    let prepLoaded = false;
    let ordersLoaded = false;

    const checkLoading = () => {
      if (prepLoaded && ordersLoaded) {
        setLoading(false);
      }
    };

    const stopPrep = subscribeToPrepMinutes(
      shopId,
      (minutes) => {
        setPrepMinutes(minutes);
        prepLoaded = true;
        checkLoading();
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    const stopOrders = subscribeToOpenOrders(
      shopId,
      (orders) => {
        setOpenOrders(orders);
        ordersLoaded = true;
        checkLoading();
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return () => {
      stopPrep();
      stopOrders();
    };
  }, [shopId]);

  const estimatedWait = calculateEstimatedWait(openOrders, prepMinutes);

  return {
    prepMinutes,
    openOrders,
    estimatedWait,
    loading,
    error,
  };
}