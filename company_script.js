const symbol = new URLSearchParams(location.search).get('symbol');
const company = findDemoCompany(symbol);
const container = document.querySelector('.company_inf_cont');
if (!company) {
    container.textContent = 'Demo company not found. Return to search to select a company.';
} else {
    container.innerHTML = `<div class="company_head_cont"><img src="no-image.png" alt=""><h2>${company.name} (${company.symbol})</h2></div><div class="price"><h4>Demo price $${company.price.toFixed(2)}</h4><p class="persentage" style="color:${company.change < 0 ? 'red' : 'green'}">(${company.change.toFixed(2)}%)</p></div><div class="main_info"><p>${company.description}</p></div>`;
    const width=800, height=260, padding=28, values=company.history;
    const min=Math.min(...values), max=Math.max(...values), range=max-min || 1;
    const points=values.map((value, i) => `${padding + i * (width-2*padding)/(values.length-1)},${height-padding-(value-min)*(height-2*padding)/range}`).join(' ');
    document.querySelector('#history-chart').innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Fictional price history for ${company.name}"><line x1="${padding}" y1="${height-padding}" x2="${width-padding}" y2="${height-padding}" stroke="#888"/><polyline points="${points}" fill="none" stroke="#e45a76" stroke-width="4"/><text x="${padding}" y="18" fill="currentColor">$${max.toFixed(2)}</text><text x="${padding}" y="${height-4}" fill="currentColor">$${min.toFixed(2)} - earlier</text><text x="${width-85}" y="${height-4}" fill="currentColor">latest</text></svg>`;
}
