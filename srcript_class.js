class HistoryDemo {
    constructor() {
        this.curent_inf_cont = document.querySelector('.curent_inf_cont');
        this.selected = get_arr_compare().filter(symbol => findDemoCompany(symbol));
        document.querySelector('main').innerHTML = `<div class="menu"><input class="input" type="search" aria-label="Search demo companies" placeholder="Search by company or symbol"><button class="search">Search</button></div><div class="ans"></div><div class="global_ans"></div>`;
        this.input = document.querySelector('.input');
        this.ans = document.querySelector('.ans');
        this.results = document.querySelector('.global_ans');
        this.limit = document.querySelector('.imput_compare');
        this.setLimit(get_input_compare());
        this.input.addEventListener('input', () => {
            this.results.innerHTML = '';
            this.search(this.ans);
        });
        document.querySelector('.search').addEventListener('click', () => { this.search(this.results); this.ans.innerHTML=''; });
        this.input.addEventListener('keydown', event => { if (event.key === 'Enter') { this.search(this.results); this.ans.innerHTML=''; } });
        this.limit.addEventListener('change', () => this.setLimit(this.limit.value));
        document.querySelector('button.compare').addEventListener('click', () => {
            if (!this.selected.length) { this.results.textContent = 'Select companies to compare.'; return; }
            window.open(`compare.html?companys=${encodeURIComponent(this.selected.join(','))}`, '_blank');
        });
        this.renderSelected();
        this.curent_inf_cont.innerHTML = DEMO_COMPANIES.map(c => `<div class="symbol_pers_slider"><p>${c.symbol}</p><p class="persentage"> (${c.change.toFixed(2)}%)</p></div>`).join('');
    }
    setLimit(value) {
        const requested = Number(value);
        const valid = Number.isFinite(requested) && requested > 0 ? Math.floor(requested) : 4;
        this.limit.value = Math.max(2, this.selected.length, Math.min(99, valid));
        set_input_compare(this.limit.value);
    }
    search(container) {
        const query = this.input.value.trim().toLowerCase();
        if (!query) { container.innerHTML=''; return; }
        const matches = DEMO_COMPANIES.filter(c => c.name.toLowerCase().includes(query) || c.symbol.toLowerCase().includes(query));
        container.innerHTML = matches.length ? matches.map(c => `<div class="company_cont"><img src="no-image.png" alt=""><p class="name_comp"><a href="company.html?symbol=${encodeURIComponent(c.symbol)}">${c.name}</a></p><div class="symbol_pers"><p>(${c.symbol})&nbsp;</p><p class="persentage" style="color:${c.change < 0 ? 'red' : 'green'}">${c.change.toFixed(2)}%</p></div><button class="info" data-symbol="${c.symbol}" ${this.selected.includes(c.symbol) ? 'disabled' : ''}>Compare</button></div>`).join('') : '<p>No demo companies found.</p>';
        container.querySelectorAll('.info').forEach(button => button.addEventListener('click', () => {
            if (this.selected.length >= Number(this.limit.value)) { this.results.textContent = 'Comparison limit reached.'; return; }
            if (!this.selected.includes(button.dataset.symbol)) this.selected.push(button.dataset.symbol);
            set_arr_compare(this.selected);
            this.renderSelected();
            document.querySelectorAll(`.info[data-symbol="${button.dataset.symbol}"]`).forEach(item => item.disabled=true);
        }));
    }
    renderSelected() {
        const container = document.querySelector('.company_to_compare');
        container.innerHTML = this.selected.map(symbol => `<button type="button" class="compare_symbol" data-symbol="${symbol}" title="Remove ${symbol}">${symbol} &times;</button>`).join('');
        container.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
            this.selected = this.selected.filter(symbol => symbol !== button.dataset.symbol);
            set_arr_compare(this.selected);
            this.renderSelected();
            document.querySelectorAll(`.info[data-symbol="${button.dataset.symbol}"]`).forEach(item => item.disabled=false);
        }));
    }
}
const main = new HistoryDemo();
