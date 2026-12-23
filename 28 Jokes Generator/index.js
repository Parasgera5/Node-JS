
import https from 'https'
import chalk from 'chalk'

const getJokes = () => {
    const url = 'https://official-joke-api.appspot.com/random_joke';

    https.get(url, (response) => {
        let data = "";

        response.on('data', (chunk) => {
            data += chunk;
        });

        response.on('end', () => {

            if (response.statusCode !== 200) {
                console.log(chalk.red(
                    `API Error: ${response.statusCode}`
                ));
                console.log(chalk.yellow('Please try again later.'));
                return;
            }

            try {
                const joke = JSON.parse(data);

                console.log(chalk.yellow.bold('\n😂 Random Joke\n'));
                console.log(chalk.red.bold(joke.setup));
                console.log(chalk.blue.bgRed.bold(joke.punchline));

            } catch (error) {
                console.log(chalk.red('Error parsing JSON:', error.message));
            }
        });

    }).on('error', (error) => {
        console.log(chalk.red('Network Error:', error.message));
    });
};

getJokes();
