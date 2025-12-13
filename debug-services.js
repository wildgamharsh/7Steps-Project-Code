const { getAllServices } = require('./src/actions/catalogue');

async function test() {
    console.log("Testing getAllServices...");
    try {
        const result = await getAllServices();
        if (result.success) {
            console.log("Success! Found " + result.data.length + " subcategories.");
            console.log(JSON.stringify(result.data[0] || {}, null, 2));
        } else {
            console.error("Failed:", result.error);
        }
    } catch (e) {
        console.error("CRASH:", e);
    }
}

test();
