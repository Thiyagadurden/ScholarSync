let chart;

document.getElementById('searchBtn').addEventListener('click', async () => {
  const course = document.getElementById('course').value.trim();
  const interests = document.getElementById('interests').value.trim();
  const gpa = document.getElementById('gpa').value.trim() || '0';
  const location = document.getElementById('location').value.trim() || 'Any';

  const params = new URLSearchParams({ course, interests, gpa, location });
  const res = await fetch(`search?${params.toString()}`);
  const data = await res.json();

  renderResults(data);
  renderChart(data.categoryCounts);
});

function renderResults(data) {
  const list = document.getElementById('list');
  const summary = document.getElementById('summary');

  summary.innerHTML = `<b>${data.results.length}</b> scholarships matched & ranked.`;
  list.innerHTML = '';

  data.results.forEach(s => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <h3>${escapeHtml(s.title)}</h3>
      <div class="meta">
        <span><b>Provider:</b> ${escapeHtml(s.provider || '—')}</span> •
        <span><b>Category:</b> ${escapeHtml(s.category || '—')}</span> •
        <span><b>Location:</b> ${escapeHtml(s.country || '—')}</span> •
        <span><b>GPA Req:</b> ${s.gpa_required ?? '—'}</span> •
        <span><b>Amount:</b> ${formatAmount(s.amount)}</span> •
        <span><b>Deadline:</b> ${escapeHtml(s.deadline || '—')}</span> •
        <span><b>Score:</b> ${s.score}</span>
      </div>
      <p>${escapeHtml(s.description || '')}</p>
    `;
    list.appendChild(div);
  });
}

function renderChart(categoryCounts) {
  const labels = Object.keys(categoryCounts);
  const values = Object.values(categoryCounts);

  const ctx = document.getElementById('catChart').getContext('2d');
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ label: 'Matching Scholarships by Category', data: values }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
    }
  });
}

function formatAmount(a) {
  if (a == null) return '—';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(a);
}

function escapeHtml(s) {
  return (s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}