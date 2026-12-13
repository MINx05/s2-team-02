export function summarizeOrders(orders) {
  const itemTotals = new Map();
  const hourlyOrders = new Map();

  for (const order of orders) {
    for (const item of Array.isArray(order.items) ? order.items : []) {
      const id = item.itemId || item.name;
      const qty = Number(item.qty);

      if (!id || !Number.isFinite(qty) || qty <= 0) continue;

      const total = itemTotals.get(id) ?? {
        id,
        name: item.name || "Unnamed item",
        quantity: 0,
      };

      total.quantity += qty;
      itemTotals.set(id, total);
    }

    const date = order.createdAt?.toDate?.();
    if (date instanceof Date && Number.isFinite(date.getTime())) {
      const hour = date.getHours();
      hourlyOrders.set(hour, (hourlyOrders.get(hour) ?? 0) + 1);
    }
  }

  const bestSellers = [...itemTotals.values()].sort(
    (a, b) => b.quantity - a.quantity || a.name.localeCompare(b.name),
  );

  const busyHours = [...hourlyOrders.entries()]
    .map(([hour, orderCount]) => ({
      hour,
      label: `${String(hour).padStart(2, "0")}:00-${String(
        (hour + 1) % 24,
      ).padStart(2, "0")}:00`,
      orderCount,
    }))
    .sort((a, b) => b.orderCount - a.orderCount || a.hour - b.hour);

  return { bestSellers, busyHours };
}
