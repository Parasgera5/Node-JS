
import readline from 'readline';
import axios from 'axios';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ask = (question) => {
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            resolve(answer.trim());
        });
    });
};

const convertCurrency = async () => {
    try {
        console.log('\n========== CURRENCY CONVERTER ==========\n');

        const amount = Number(await ask('Enter amount: '));

        if (!Number.isFinite(amount) || amount <= 0) {
            console.log('Please enter a valid positive amount!');
            return;
        }

        const fromCurrency = (
            await ask('From currency (e.g. USD): ')
        ).toUpperCase();

        const toCurrency = (
            await ask('To currency (e.g. INR): ')
        ).toUpperCase();

        if (
            !/^[A-Z]{3}$/.test(fromCurrency) ||
            !/^[A-Z]{3}$/.test(toCurrency)
        ) {
            console.log('Invalid currency code!');
            return;
        }

        if (fromCurrency === toCurrency) {
            console.log(`\n${amount} ${fromCurrency} = ${amount} ${toCurrency}`);
            return;
        }

        console.log('\nFetching exchange rates...');

        const response = await axios.get(
            `https://api.exchangerate.dev/v1/latest/${fromCurrency}`,
            {
                params: {
                    symbols: toCurrency
                },
                timeout: 10000
            }
        );

        const rate = response.data.rates?.[toCurrency];

        if (!Number.isFinite(rate) || rate <= 0) {
            throw new Error('Exchange rate not available!');
        }

        const convertedAmount = amount * rate;

        console.log('\n========== RESULT ==========');

        console.log(
            `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`
        );

        console.log(
            `Exchange Rate: 1 ${fromCurrency} = ${rate} ${toCurrency}`
        );

        console.log('============================\n');

    } catch (error) {
        if (error.response) {
            console.log('API Error:', error.response.status);
        } else if (error.code === 'ECONNABORTED') {
            console.log('Request timed out!');
        } else {
            console.log('Error:', error.message);
        }
    }
};

const startApp = async () => {
    console.log('\nWelcome to Currency Converter CLI!');

    let running = true;

    while (running) {
        await convertCurrency();

        const choice = (
            await ask('Do you want to convert again? (y/n): ')
        ).toLowerCase();

        if (choice !== 'y') {
            running = false;
            console.log('\nThank you for using Currency Converter!');
            rl.close();
        }
    }
};

startApp();