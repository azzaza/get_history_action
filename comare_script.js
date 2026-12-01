const requested = (new URLSearchParams(location.search).get('companys') || '').split(',').map(s => s.trim()).filter(Boolean);
const companies = [...new Set(requested)].map(findDemoCompany).filter(Boolean);
const compare = document.querySelector('.compare');
compare.innerHTML = companies.length ? companies.map(c => `<div class="compare_cont"><p class="name">${c.name}</p><img src="no-image.png" alt=""><p>${c.symbol}</p><p class="persentage" style="color:${c.change < 0 ? 'red' : 'green'}">(${c.change.toFixed(2)}%)</p><p>$${c.price.toFixed(2)}</p></div>`).join('') : '<p>No demo companies selected. Return to search to select companies.</p>';
