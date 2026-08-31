import "./Dashboard.css";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
);

function Dashboard() {
    const funnelData = {
        labels: [
            "Sessions",
            "Product View",
            "Add to Cart",
            "Checkout",
            "Purchase",
        ],
        datasets: [
            {
                label: "Customer Sessions",
                data: [5000, 4333, 2492, 1667, 1053],
                backgroundColor: [
                    "#173f5f",
                    "#20639b",
                    "#3caea3",
                    "#f6c85f",
                    "#ed553b",
                ],
                borderRadius: 6,
            },
        ],
    };

    const funnelOptions = {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false,
            },

            tooltip: {
                callbacks: {
                    label: (context) =>
                        `${context.raw.toLocaleString()} sessions`,
                },
            },
        },

        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    precision: 0,
                },
                grid: {
                    color: "#e9eef5",
                },
            },

            x: {
                grid: {
                    display: false,
                },
            },
        },
    };
    const deviceData = {
        labels: ["Desktop", "Mobile"],
        datasets: [
            {
                label: "Conversion Rate",
                data: [32.06, 14.41],
                backgroundColor: ["#20639b", "#3caea3"],
                borderRadius: 8,
            },
        ],
    };

    const deviceOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                callbacks: {
                    label: (context) => `${context.raw}% conversion`,
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 40,
                ticks: {
                    callback: (value) => `${value}%`,
                },
                grid: {
                    color: "#e9eef5",
                },
            },
            x: {
                grid: {
                    display: false,
                },
            },
        },
    };

    const performanceData = {
        labels: ["Fast", "Medium", "Slow"],
        datasets: [
            {
                label: "Conversion Rate",
                data: [33.65, 17.65, 3.09],
                backgroundColor: ["#3caea3", "#f6c85f", "#ed553b"],
                borderRadius: 8,
            },
        ],
    };

    const performanceOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                callbacks: {
                    label: (context) => `${context.raw}% conversion`,
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 40,
                ticks: {
                    callback: (value) => `${value}%`,
                },
                grid: {
                    color: "#e9eef5",
                },
            },
            x: {
                grid: {
                    display: false,
                },
            },
        },
    };
    return (
        <div className="analytics-dashboard">
            <header className="dashboard-header">
                <div>
                    <p className="dashboard-eyebrow">CUSTOMER JOURNEY ANALYTICS</p>
                    <h1>Digital Customer Journey & Conversion Performance</h1>
                    <p className="dashboard-subtitle">
                        Analysis of 5,000 simulated customer sessions across the
                        e-commerce purchase journey.
                    </p>
                </div>
            </header>

            <section className="dashboard-kpis">
                <div className="kpi-card">
                    <span>Total Sessions</span>
                    <strong>5,000</strong>
                    <small>Customer sessions analysed</small>
                </div>

                <div className="kpi-card">
                    <span>Overall Conversion</span>
                    <strong>21.06%</strong>
                    <small>Sessions completing purchase</small>
                </div>

                <div className="kpi-card">
                    <span>Desktop Conversion</span>
                    <strong>32.06%</strong>
                    <small>Desktop customer sessions</small>
                </div>

                <div className="kpi-card">
                    <span>Mobile Conversion</span>
                    <strong>14.41%</strong>
                    <small>Mobile customer sessions</small>
                </div>
            </section>

            <section className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <p className="section-eyebrow">PURCHASE FUNNEL</p>
                        <h2>Customer Journey Drop-Off</h2>
                    </div>

                    <div className="section-insight">
                        <strong>21.06%</strong>
                        <span>reached purchase</span>
                    </div>
                </div>

                <p className="section-description">
                    Customer progression across the simulated e-commerce purchase journey,
                    showing where sessions were lost before purchase completion.
                </p>

                <div className="funnel-chart">
                    <Bar data={funnelData} options={funnelOptions} />
                </div>
            </section>
            <section className="analysis-grid">
                <div className="analysis-card">
                    <div className="analysis-card-header">
                        <div>
                            <p className="section-eyebrow">DEVICE ANALYSIS</p>
                            <h2>Conversion by Device</h2>
                        </div>
                    </div>

                    <p className="analysis-description">
                        Desktop customers converted at more than twice the rate of mobile
                        customers.
                    </p>

                    <div className="comparison-chart">
                        <Bar data={deviceData} options={deviceOptions} />
                    </div>

                    <div className="insight-box">
                        <strong>Key finding</strong>
                        <p>
                            Desktop conversion was 32.06% compared with 14.41% on mobile,
                            highlighting mobile as the weaker-performing customer segment.
                        </p>
                    </div>
                </div>

                <div className="analysis-card">
                    <div className="analysis-card-header">
                        <div>
                            <p className="section-eyebrow">PERFORMANCE ANALYSIS</p>
                            <h2>Conversion by Page Speed</h2>
                        </div>
                    </div>

                    <p className="analysis-description">
                        Conversion declined substantially as average page-load time increased.
                    </p>

                    <div className="comparison-chart">
                        <Bar data={performanceData} options={performanceOptions} />
                    </div>

                    <div className="insight-box">
                        <strong>Key finding</strong>
                        <p>
                            Fast sessions converted at 33.65%, while slow sessions converted
                            at only 3.09%, supporting further investigation into digital
                            performance.
                        </p>
                    </div>
                </div>
            </section>
            <section className="optimisation-section">
                <div className="optimisation-header">
                    <div>
                        <p className="section-eyebrow">MEASURED OPTIMISATION</p>
                        <h2>Technical Performance Improvement</h2>
                    </div>

                    <div className="optimisation-highlight">
                        <strong>87.6%</strong>
                        <span>CLS reduction</span>
                    </div>
                </div>

                <p className="optimisation-description">
                    Lighthouse testing identified significant layout instability in the
                    production build. Two frontend optimisation stages were implemented
                    and measured using repeatable mobile Lighthouse testing.
                </p>

                <div className="optimisation-grid">
                    <div className="optimisation-card">
                        <span className="metric-label">Cumulative Layout Shift</span>

                        <div className="metric-change">
                            <strong>0.909</strong>
                            <span>→</span>
                            <strong>0.113</strong>
                        </div>

                        <p>Baseline to final production result</p>

                        <div className="metric-result">
                            87.6% reduction
                        </div>
                    </div>

                    <div className="optimisation-card">
                        <span className="metric-label">Lighthouse Performance</span>

                        <div className="metric-change">
                            <strong>74</strong>
                            <span>→</span>
                            <strong>95</strong>
                        </div>

                        <p>Mobile production Lighthouse score</p>

                        <div className="metric-result">
                            +21 points
                        </div>
                    </div>
                </div>

                <div className="optimisation-journey">
                    <div className="optimisation-step">
                        <span>Baseline</span>
                        <strong>CLS 0.909</strong>
                        <small>Performance 74</small>
                    </div>

                    <div className="optimisation-arrow">→</div>

                    <div className="optimisation-step">
                        <span>Image Dimensions</span>
                        <strong>CLS 0.338</strong>
                        <small>Performance 82</small>
                    </div>

                    <div className="optimisation-arrow">→</div>

                    <div className="optimisation-step">
                        <span>Layout Stabilisation</span>
                        <strong>CLS 0.113</strong>
                        <small>Performance 95</small>
                    </div>
                </div>

                <div className="optimisation-note">
                    <strong>Measured outcome</strong>
                    <p>
                        Layout stability improved substantially after reserving image space
                        and stabilising product-card dimensions. FCP remained at 1.4s and
                        TBT remained at 0ms. LCP changed from 2.2s to 2.3s, so no LCP
                        improvement is claimed.
                    </p>
                </div>
            </section>
            <section className="decision-section">
                <div className="decision-header">
                    <div>
                        <p className="section-eyebrow">BUSINESS DECISION</p>
                        <h2>Recommended Priority</h2>
                    </div>
                </div>

                <div className="decision-highlight">
                    <strong>Prioritise the digital browsing experience</strong>
                    <p>
                        The analysis indicated that mobile customers and slower sessions
                        were associated with substantially lower conversion. Based on the
                        evidence, layout stability was selected as the first technical
                        improvement to address before making broader changes based only on
                        product-preference assumptions.
                    </p>
                </div>

                <div className="recommendations-grid">
                    <div className="recommendation-card">
                        <span>01</span>
                        <h3>Monitor Mobile Separately</h3>
                        <p>
                            Track mobile conversion independently from desktop conversion to
                            identify whether the weaker-performing segment improves over time.
                        </p>
                    </div>

                    <div className="recommendation-card">
                        <span>02</span>
                        <h3>Track Funnel Drop-Off</h3>
                        <p>
                            Monitor customer progression through product view, cart, checkout
                            and purchase stages to identify where abandonment is increasing.
                        </p>
                    </div>

                    <div className="recommendation-card">
                        <span>03</span>
                        <h3>Link Performance to Business KPIs</h3>
                        <p>
                            Review page-performance metrics alongside conversion rather than
                            treating technical performance and business performance separately.
                        </p>
                    </div>

                    <div className="recommendation-card">
                        <span>04</span>
                        <h3>Validate With Real Customer Data</h3>
                        <p>
                            Use production customer behaviour data to determine whether improved
                            layout stability is associated with measurable conversion changes.
                        </p>
                    </div>
                </div>

                <div className="decision-note">
                    <strong>Decision supported by analysis</strong>
                    <p>
                        The project does not claim that layout instability caused customer
                        abandonment. It identifies layout instability as a measurable
                        digital-experience issue that was prioritised and improved through
                        controlled testing.
                    </p>
                </div>
            </section>
        </div>
    );
}

export default Dashboard;