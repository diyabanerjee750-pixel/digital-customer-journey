function getSessionId() {
    let sessionId = sessionStorage.getItem("session_id");

    if (!sessionId) {
        sessionId = `session_${Date.now()}_${Math.floor(
            Math.random() * 10000
        )}`;

        sessionStorage.setItem("session_id", sessionId);
    }

    return sessionId;
}

function getDeviceType() {
    const width = window.innerWidth;

    if (width <= 768) {
        return "mobile";
    }

    if (width <= 1024) {
        return "tablet";
    }

    return "desktop";
}

export function trackEvent(eventName, eventData = {}) {
    const existingEvents =
        JSON.parse(localStorage.getItem("journey_events")) || [];

    const event = {
        event_id: `event_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
        session_id: getSessionId(),
        event_name: eventName,
        timestamp: new Date().toISOString(),
        device_type: getDeviceType(),
        page_path: window.location.pathname,
        ...eventData,
    };

    const updatedEvents = [...existingEvents, event];

    localStorage.setItem(
        "journey_events",
        JSON.stringify(updatedEvents)
    );

    console.log("Journey Event:", event);
}

export function getJourneyEvents() {
    return JSON.parse(
        localStorage.getItem("journey_events")
    ) || [];
}

export function clearJourneyEvents() {
    localStorage.removeItem("journey_events");
}
export function exportJourneyEvents() {
  const events = getJourneyEvents();

  if (events.length === 0) {
    alert("No journey events available to export.");
    return;
  }

  const jsonData = JSON.stringify(events, null, 2);

  const blob = new Blob([jsonData], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "journey-events.json";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}