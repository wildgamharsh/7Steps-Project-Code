
import { getAllServices } from './src/actions/catalogue';

async function test() {
    console.log("Testing getAllServices...");
    try {
        const result = await getAllServices();
        if (result.success) {
            console.log("Success! Found " + result.data.length + " subcategories.");
            // console.log(JSON.stringify(result.data[0] || {}, null, 2));
        } else {
            console.error("Failed:", result.error);
            if (result.error.includes('variants')) {
                console.log("CAUSE: Database schema likely missing 'variants' relation.");
            }
        }
    } catch (e) {
        console.error("CRASH:", e);
    }
}

test();
