async function loadUser() {
    const res = await fetch('/api/user');
    const data = await res.json();

    document.getElementById('content').innerHTML = `
        <div class="card">
            <img src="${data.user.picture}">
            <p><b>${data.user.firstName} ${data.user.lastName}</b></p>
            <p>Gender: ${data.user.gender}</p>
            <p>Age: ${data.user.age}</p>
            <p>Address: ${data.user.address}</p>
        </div>

        <div class="card">
            <img src="${data.country.flag}">
            <p>Country: ${data.country.name}</p>
            <p>Capital: ${data.country.capital}</p>
            <p>Languages: ${data.country.languages}</p>
            <p>Currency: ${data.country.currency}</p>
            <p>1 ${data.country.currency} = ${data.rates.USD} USD</p>
            <p>1 ${data.country.currency} = ${data.rates.KZT} KZT</p>
        </div>

        <div class="card">
            <h3>News</h3>
            ${data.news.map(n => `
                <div>
                    <img src="${n.image || ''}">
                    <p><b>${n.title}</b></p>
                    <p>${n.description || ''}</p>
                    <a href="${n.url}" target="_blank">Read</a>
                </div>
            `).join('')}
        </div>
    `;
}
