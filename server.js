// D:\administatordashboard\admin-dashboard-charts\server.js

const express = require('express');
const cors = require('cors'); // Need to keep cors

const app = express();
const PORT = 3000;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- 🚫 MONGODB REPLACEMENT: Static In-Memory Data ---
const staticMetricsData = [
    { date: new Date('2024-05-20'), users: 150, sales: 500, views: 2500 },
    { date: new Date('2024-05-21'), users: 180, sales: 650, views: 3100 },
    { date: new Date('2024-05-22'), users: 130, sales: 400, views: 1900 },
    { date: new Date('2024-05-23'), users: 200, sales: 800, views: 4200 },
    { date: new Date('2024-05-24'), users: 220, sales: 950, views: 5000 },
];

console.log('Using static in-memory data instead of MongoDB.');

// --- API Endpoint: Computes and sends chart data ---
app.get('/api/dashboard/metrics', (req, res) => {
    try {
        const metrics = staticMetricsData;

        // Compute KPI Totals
        const totalUsers = metrics.reduce((sum, m) => sum + m.users, 0);
        const totalSales = metrics.reduce((sum, m) => sum + m.sales, 0);
        const totalViews = metrics.reduce((sum, m) => sum + m.views, 0);

        const chartData = {
            // Data for Line/Bar Charts (Trends)
            dailyMetrics: {
                // Formatting date to YYYY-MM-DD
                labels: metrics.map(m => m.date.toISOString().split('T')[0]),
                users: metrics.map(m => m.users),
                sales: metrics.map(m => m.sales)
            },
            // Data for Pie/Doughnut Chart (Ratio - using overall totals)
            summaryRatio: {
                labels: ['Total Users', 'Total Sales Value', 'Total Views'],
                data: [totalUsers, totalSales, totalViews]
            },
            // Data for KPI Cards
            totals: {
                totalUsers: totalUsers,
                // Calculate average sales
                avgSales: (totalSales / metrics.length).toFixed(2),
                totalViews: totalViews
            }
        };

        res.json(chartData);
    } catch (error) {
        console.error('Error fetching dashboard data:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// --- Start Server ---
app.listen(PORT, () => {
    console.log(`🌍 Server is running on http://localhost:${PORT}`);
    console.log(`Open index.html in your browser to view the dashboard.`);
});