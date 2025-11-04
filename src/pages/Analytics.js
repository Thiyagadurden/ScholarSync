import React, { useState, useEffect } from 'react';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { Download, TrendingUp, Users, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const Analytics = ({ setLoading }) => {
  const [stats, setStats] = useState({
    totalScholarships: 1247,
    totalAmount: 456000000,
    categories: {
      'STEM': 456,
      'Arts': 234,
      'Business': 189,
      'Medicine': 156,
      'Social Sciences': 134,
      'Other': 78
    },
    monthlyApplications: [120, 145, 189, 234, 267, 298]
  });

  useEffect(() => {
    setLoading(false);
  }, [setLoading]);

  const downloadCSV = () => {
    const csvData = [
      ['Category', 'Count', 'Percentage'],
      ...Object.entries(stats.categories).map(([category, count]) => [
        category,
        count,
        ((count / stats.totalScholarships) * 100).toFixed(1) + '%'
      ])
    ];

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scholarship-analytics.csv';
    a.click();
    toast.success('CSV file downloaded successfully!');
  };

  const downloadReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      summary: {
        totalScholarships: stats.totalScholarships,
        totalAmount: stats.totalAmount,
        averageAmount: Math.round(stats.totalAmount / stats.totalScholarships)
      },
      categoryBreakdown: stats.categories,
      trends: {
        monthlyGrowth: '12.5%',
        popularCategory: 'STEM',
        emergingTrends: ['AI/ML Scholarships', 'Sustainability Focus', 'Remote Learning']
      }
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scholarship-report.json';
    a.click();
    toast.success('Detailed report downloaded!');
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
  };

  const barData = {
    labels: Object.keys(stats.categories),
    datasets: [{
      label: 'Scholarships',
      data: Object.values(stats.categories),
      backgroundColor: '#4f46e5'
    }]
  };

  const pieData = {
    labels: Object.keys(stats.categories),
    datasets: [{
      data: Object.values(stats.categories),
      backgroundColor: ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
    }]
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Applications',
      data: [120, 145, 189, 234, 267, 298],
      borderColor: '#4f46e5',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      tension: 0.4
    }]
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px' }}>Scholarship Analytics</h1>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-primary" onClick={downloadCSV}>
              <Download size={16} style={{ marginRight: '8px' }} />
              Download CSV
            </button>
            <button className="btn btn-primary" onClick={downloadReport}>
              <Download size={16} style={{ marginRight: '8px' }} />
              Full Report
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-3" style={{ marginBottom: '40px' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <TrendingUp size={24} color="white" />
            </div>
            <h3 style={{ fontSize: '32px', marginBottom: '8px' }}>
              {stats.totalScholarships.toLocaleString()}
            </h3>
            <p style={{ color: '#6b7280' }}>Total Scholarships</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <DollarSign size={24} color="white" />
            </div>
            <h3 style={{ fontSize: '32px', marginBottom: '8px' }}>
              ₹{(stats.totalAmount / 10000000).toFixed(1)} Cr
            </h3>
            <p style={{ color: '#6b7280' }}>Total Value</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <Users size={24} color="white" />
            </div>
            <h3 style={{ fontSize: '32px', marginBottom: '8px' }}>
              {Math.round(stats.totalAmount / stats.totalScholarships / 1000)}K
            </h3>
            <p style={{ color: '#6b7280' }}>Avg. Amount</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-2" style={{ gap: '32px', marginBottom: '40px' }}>
          <div className="card">
            <h3 style={{ marginBottom: '24px' }}>Scholarships by Category</h3>
            <div style={{ height: '300px' }}>
              <Bar data={barData} options={chartOptions} />
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '24px' }}>Category Distribution</h3>
            <div style={{ height: '300px' }}>
              <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '24px' }}>Application Trends (2024)</h3>
          <div style={{ height: '200px' }}>
            <Line data={lineData} options={chartOptions} />
          </div>
        </div>

        {/* Data Table */}
        <div className="card" style={{ marginTop: '32px' }}>
          <h3 style={{ marginBottom: '24px' }}>Category Breakdown</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Category</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Count</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Percentage</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Avg. Amount</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(stats.categories).map(([category, count]) => (
                  <tr key={category} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '12px', fontWeight: '600' }}>{category}</td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>{count}</td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      {((count / stats.totalScholarships) * 100).toFixed(1)}%
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      ₹{Math.round(Math.random() * 500000 + 100000).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;