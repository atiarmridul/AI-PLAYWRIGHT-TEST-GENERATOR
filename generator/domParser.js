const cheerio = require('cheerio');

function extractElements(html) {

    const $ = cheerio.load(html);

    const inputs = [];

    $('input, button, a, select').each((i, el) => {

        inputs.push({
            tag: el.tagName,
            id: $(el).attr('id'),
            name: $(el).attr('name'),
            text: $(el).text()
        });

    });

    return inputs;
}

module.exports = { extractElements };