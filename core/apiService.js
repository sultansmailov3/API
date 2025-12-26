const axios = require('axios');

exports.getUserData = async (req, res) => {
    try {
        // 1️⃣ Random User
        const userRes = await axios.get('https://randomuser.me/api/');
        const u = userRes.data.results[0];

        const user = {
            firstName: u.name.first,
            lastName: u.name.last,
            gender: u.gender,
            age: u.dob.age,
            dob: u.dob.date,
            picture: u.picture.large,
            city: u.location.city,
            country: u.location.country,
            address: `${u.location.street.name} ${u.location.street.number}`
        };

        // 2️⃣ Country info
        const countryRes = await axios.get(
            `https://restcountries.com/v3.1/name/${user.country}`
        );
        const c = countryRes.data[0];

        const currencyCode = Object.keys(c.currencies)[0];

        const country = {
            name: c.name.common,
            capital: c.capital?.[0] || 'N/A',
            languages: Object.values(c.languages || {}).join(', '),
            currency: currencyCode,
            flag: c.flags.png
        };

        // 3️⃣ Exchange Rate
        const rateRes = await axios.get(
            `https://v6.exchangerate-api.com/v6/${process.env.EXCHANGE_API_KEY}/latest/${currencyCode}`
        );

        const rates = {
            USD: rateRes.data.conversion_rates.USD,
            KZT: rateRes.data.conversion_rates.KZT
        };

        // 4️⃣ News
        const newsRes = await axios.get(
            `https://newsapi.org/v2/top-headlines?q=${user.country}&language=en&pageSize=5&apiKey=${process.env.NEWS_API_KEY}`
        );

        const news = newsRes.data.articles.map(a => ({
            title: a.title,
            description: a.description,
            image: a.urlToImage,
            url: a.url
        }));

        res.json({ user, country, rates, news });

    } catch (err) {
        res.status(500).json({ error: 'API error' });
    }
};
