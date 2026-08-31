import {
    getJourneyEvents,
    exportJourneyEvents,
    clearJourneyEvents,
} from "../analytics/tracker";
import {
    saveSimulatedJourneyData,
    exportSimulatedJourneyData,
} from "../analytics/simulator";

function Analytics() {
    const events = getJourneyEvents();
    const simulatedEvents =
        JSON.parse(
            localStorage.getItem("simulated_journey_events")
        ) || [];

    return (
        <main>
            <h1>Journey Analytics</h1>

            <p>Total Events: {events.length}</p>

            <button
                type="button"
                onClick={exportJourneyEvents}
            >
                Export Events
            </button>

            <button
                type="button"
                onClick={() => {
                    clearJourneyEvents();
                    window.location.reload();
                }}
            >
                Clear Events
            </button>
            <button
                type="button"
                onClick={() => {
                    saveSimulatedJourneyData(5000);
                    window.location.reload();
                }}
            >
                Generate 5,000 Sessions
            </button>

            <button
                type="button"
                onClick={exportSimulatedJourneyData}
            >
                Export Simulated Data
            </button>
            <p>
                Simulated Events: {simulatedEvents.length}
            </p>

            <pre>
                {JSON.stringify(events, null, 2)}
            </pre>
        </main>
    );
}

export default Analytics;