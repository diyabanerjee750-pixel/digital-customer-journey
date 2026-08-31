import products from "../data/products";

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createEvent({
  sessionId,
  eventName,
  timestamp,
  deviceType,
  pagePath,
  extraData = {},
}) {
  return {
    event_id: `event_${Date.now()}_${Math.floor(Math.random() * 1000000)}`,
    session_id: sessionId,
    event_name: eventName,
    timestamp,
    device_type: deviceType,
    page_path: pagePath,
    ...extraData,
  };
}

function addSeconds(date, seconds) {
  return new Date(date.getTime() + seconds * 1000);
}

export function generateSimulatedJourneyData(sessionCount = 5000) {
  const events = [];

  for (let i = 1; i <= sessionCount; i += 1) {
    const sessionId = `sim_session_${i}`;

    const deviceType = Math.random() < 0.62 ? "mobile" : "desktop";

    const product = randomChoice(products);

    const sessionStart = new Date(
      Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)
    );

    const pageLoadTime =
      deviceType === "mobile"
        ? Number(randomBetween(2.2, 5.8).toFixed(2))
        : Number(randomBetween(1.3, 4.2).toFixed(2));

    let currentTime = sessionStart;

    events.push(
      createEvent({
        sessionId,
        eventName: "product_list_view",
        timestamp: currentTime.toISOString(),
        deviceType,
        pagePath: "/products",
        extraData: {
          page_load_time: pageLoadTime,
        },
      })
    );

    const reachesProduct =
      Math.random() <
      (deviceType === "mobile" ? 0.84 : 0.89);

    if (!reachesProduct) {
      continue;
    }

    currentTime = addSeconds(
      currentTime,
      randomBetween(5, 25)
    );

    events.push(
      createEvent({
        sessionId,
        eventName: "product_view",
        timestamp: currentTime.toISOString(),
        deviceType,
        pagePath: `/products/${product.id}`,
        extraData: {
          product_id: product.id,
          product_name: product.name,
          category: product.category,
          price: product.price,
          page_load_time: pageLoadTime,
        },
      })
    );

    const speedPenalty =
      pageLoadTime > 4.5
        ? 0.16
        : pageLoadTime > 3.5
        ? 0.08
        : 0;

    const addToCartProbability =
      deviceType === "mobile"
        ? 0.61 - speedPenalty
        : 0.68 - speedPenalty;

    const addsToCart =
      Math.random() < addToCartProbability;

    if (!addsToCart) {
      continue;
    }

    currentTime = addSeconds(
      currentTime,
      randomBetween(8, 35)
    );

    events.push(
      createEvent({
        sessionId,
        eventName: "add_to_cart",
        timestamp: currentTime.toISOString(),
        deviceType,
        pagePath: `/products/${product.id}`,
        extraData: {
          product_id: product.id,
          product_name: product.name,
          category: product.category,
          price: product.price,
        },
      })
    );

    currentTime = addSeconds(
      currentTime,
      randomBetween(2, 12)
    );

    events.push(
      createEvent({
        sessionId,
        eventName: "cart_view",
        timestamp: currentTime.toISOString(),
        deviceType,
        pagePath: "/cart",
        extraData: {
          cart_value: product.price,
          cart_items: 1,
        },
      })
    );

    const checkoutProbability =
      deviceType === "mobile"
        ? 0.67 - speedPenalty
        : 0.76 - speedPenalty;

    const startsCheckout =
      Math.random() < checkoutProbability;

    if (!startsCheckout) {
      continue;
    }

    currentTime = addSeconds(
      currentTime,
      randomBetween(10, 40)
    );

    events.push(
      createEvent({
        sessionId,
        eventName: "checkout_started",
        timestamp: currentTime.toISOString(),
        deviceType,
        pagePath: "/checkout",
        extraData: {
          cart_value: product.price,
          cart_items: 1,
          page_load_time: pageLoadTime,
        },
      })
    );

    const purchaseProbability =
      deviceType === "mobile"
        ? 0.62 - speedPenalty
        : 0.73 - speedPenalty;

    const completesPurchase =
      Math.random() < purchaseProbability;

    if (!completesPurchase) {
      continue;
    }

    currentTime = addSeconds(
      currentTime,
      randomBetween(15, 60)
    );

    events.push(
      createEvent({
        sessionId,
        eventName: "purchase_completed",
        timestamp: currentTime.toISOString(),
        deviceType,
        pagePath: "/checkout",
        extraData: {
          order_value: product.price,
          total_items: 1,
          page_load_time: pageLoadTime,
        },
      })
    );
  }

  return events;
}

export function saveSimulatedJourneyData(sessionCount = 5000) {
  const simulatedEvents =
    generateSimulatedJourneyData(sessionCount);

  localStorage.setItem(
    "simulated_journey_events",
    JSON.stringify(simulatedEvents)
  );

  return simulatedEvents;
}

export function exportSimulatedJourneyData() {
  const events =
    JSON.parse(
      localStorage.getItem("simulated_journey_events")
    ) || [];

  if (events.length === 0) {
    alert("No simulated journey data available.");
    return;
  }

  const blob = new Blob(
    [JSON.stringify(events, null, 2)],
    {
      type: "application/json",
    }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "simulated-journey-events.json";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}