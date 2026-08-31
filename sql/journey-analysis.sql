-- ============================================================
-- DIGITAL CUSTOMER JOURNEY & CONVERSION OPTIMISATION
-- SQL ANALYSIS
-- ============================================================
-- Dataset: 5,000 simulated e-commerce customer sessions
--
-- Objective:
-- Analyse the customer purchase funnel, identify major
-- drop-off points, compare conversion across device types,
-- and investigate whether page-load performance is associated
-- with purchase conversion.
-- ============================================================


-- ============================================================
-- 1. CUSTOMER JOURNEY FUNNEL
-- Business Question:
-- Where are customers dropping out of the purchase journey?
-- ============================================================

WITH funnel AS (
    SELECT
        COUNT(DISTINCT CASE
            WHEN event_name = 'product_list_view'
            THEN session_id END) AS product_list,

        COUNT(DISTINCT CASE
            WHEN event_name = 'product_view'
            THEN session_id END) AS product_view,

        COUNT(DISTINCT CASE
            WHEN event_name = 'add_to_cart'
            THEN session_id END) AS add_to_cart,

        COUNT(DISTINCT CASE
            WHEN event_name = 'checkout_started'
            THEN session_id END) AS checkout_started,

        COUNT(DISTINCT CASE
            WHEN event_name = 'purchase_completed'
            THEN session_id END) AS purchase_completed

    FROM journey_events
)

SELECT
    product_list,
    product_view,
    add_to_cart,
    checkout_started,
    purchase_completed
FROM funnel;


-- ============================================================
-- 2. FUNNEL CONVERSION RATES
-- Business Question:
-- What percentage of customers progress through each stage?
-- ============================================================

WITH funnel AS (
    SELECT
        COUNT(DISTINCT CASE
            WHEN event_name = 'product_list_view'
            THEN session_id END) AS product_list,

        COUNT(DISTINCT CASE
            WHEN event_name = 'product_view'
            THEN session_id END) AS product_view,

        COUNT(DISTINCT CASE
            WHEN event_name = 'add_to_cart'
            THEN session_id END) AS add_to_cart,

        COUNT(DISTINCT CASE
            WHEN event_name = 'checkout_started'
            THEN session_id END) AS checkout_started,

        COUNT(DISTINCT CASE
            WHEN event_name = 'purchase_completed'
            THEN session_id END) AS purchase_completed

    FROM journey_events
)

SELECT
    ROUND(100.0 * product_view / product_list, 2)
        AS product_view_rate,

    ROUND(100.0 * add_to_cart / product_view, 2)
        AS add_to_cart_rate,

    ROUND(100.0 * checkout_started / add_to_cart, 2)
        AS checkout_rate,

    ROUND(100.0 * purchase_completed / checkout_started, 2)
        AS checkout_completion_rate,

    ROUND(100.0 * purchase_completed / product_list, 2)
        AS overall_conversion_rate

FROM funnel;


-- ============================================================
-- 3. DEVICE CONVERSION ANALYSIS
-- Business Question:
-- Does customer conversion differ between desktop and mobile?
-- ============================================================

WITH session_summary AS (
    SELECT
        session_id,
        MAX(device_type) AS device_type,

        MAX(CASE
            WHEN event_name = 'product_view'
            THEN 1 ELSE 0 END) AS viewed_product,

        MAX(CASE
            WHEN event_name = 'add_to_cart'
            THEN 1 ELSE 0 END) AS added_to_cart,

        MAX(CASE
            WHEN event_name = 'checkout_started'
            THEN 1 ELSE 0 END) AS checkout_started,

        MAX(CASE
            WHEN event_name = 'purchase_completed'
            THEN 1 ELSE 0 END) AS purchased

    FROM journey_events
    GROUP BY session_id
)

SELECT
    device_type,
    COUNT(*) AS sessions,
    SUM(viewed_product) AS product_views,
    SUM(added_to_cart) AS add_to_carts,
    SUM(checkout_started) AS checkouts,
    SUM(purchased) AS purchases,

    ROUND(
        100.0 * SUM(purchased) / COUNT(*),
        2
    ) AS conversion_rate

FROM session_summary
GROUP BY device_type
ORDER BY conversion_rate DESC;


-- ============================================================
-- 4. PAGE-LOAD PERFORMANCE ANALYSIS
-- Business Question:
-- Is page-load performance associated with conversion?
-- ============================================================

WITH session_performance AS (
    SELECT
        session_id,
        AVG(page_load_time) AS avg_load_time,

        MAX(CASE
            WHEN event_name = 'purchase_completed'
            THEN 1 ELSE 0 END) AS purchased

    FROM journey_events

    WHERE page_load_time IS NOT NULL

    GROUP BY session_id
),

performance_bands AS (
    SELECT
        *,
        CASE
            WHEN avg_load_time < 2.5
                THEN 'Fast (<2.5s)'

            WHEN avg_load_time < 3.5
                THEN 'Medium (2.5-3.5s)'

            ELSE 'Slow (3.5s+)'
        END AS load_speed

    FROM session_performance
)

SELECT
    load_speed,
    COUNT(*) AS sessions,
    ROUND(AVG(avg_load_time), 2) AS avg_load_time,
    SUM(purchased) AS purchases,

    ROUND(
        100.0 * SUM(purchased) / COUNT(*),
        2
    ) AS conversion_rate

FROM performance_bands
GROUP BY load_speed
ORDER BY avg_load_time;


-- ============================================================
-- 5. DEVICE + PAGE PERFORMANCE ANALYSIS
-- Business Question:
-- Does the relationship between page speed and conversion
-- remain when customers are separated by device type?
-- ============================================================

WITH session_performance AS (
    SELECT
        session_id,
        MAX(device_type) AS device_type,
        AVG(page_load_time) AS avg_load_time,

        MAX(CASE
            WHEN event_name = 'purchase_completed'
            THEN 1 ELSE 0 END) AS purchased

    FROM journey_events

    WHERE page_load_time IS NOT NULL

    GROUP BY session_id
),

performance_bands AS (
    SELECT
        *,
        CASE
            WHEN avg_load_time < 2.5
                THEN 'Fast (<2.5s)'

            WHEN avg_load_time < 3.5
                THEN 'Medium (2.5-3.5s)'

            ELSE 'Slow (3.5s+)'
        END AS load_speed

    FROM session_performance
)

SELECT
    device_type,
    load_speed,
    COUNT(*) AS sessions,
    SUM(purchased) AS purchases,

    ROUND(
        100.0 * SUM(purchased) / COUNT(*),
        2
    ) AS conversion_rate

FROM performance_bands

GROUP BY
    device_type,
    load_speed

ORDER BY
    device_type,
    conversion_rate DESC;