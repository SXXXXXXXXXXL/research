const axios = require('axios');
const fs = require('fs');

async function getChannelVideos(handle) {
  try {
    console.log(`Searching for @${handle} videos...`);
    const response = await axios.get(`https://www.youtube.com/@${handle}/videos`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    });
    
    const html = response.data;
    // Look for videoId patterns in YouTube's initial data JSON in HTML
    const regex = /"videoId":"([^"]+)"/g;
    const ids = [];
    let match;
    while ((match = regex.exec(html)) !== null) {
      const id = match[1];
      if (!ids.includes(id) && id.length === 11) {
        ids.push(id);
      }
    }
    console.log(`Found ${ids.length} potential video IDs for @${handle}`);
    return ids.slice(0, 10);
  } catch (error) {
    console.error(`Error getting videos for @${handle}:`, error.message);
    return [];
  }
}

async function main() {
  const saasChannels = [
    { name: 'SaaStr', handle: 'SaaStr' },
    { name: 'ChrisWalker', handle: 'ChrisWalker171' },
    { name: 'JustinWelsh', handle: 'JustinWelsh' },
    { name: 'GuillaumeMoubeche', handle: 'GuillaumeMoubeche' },
    { name: 'PeepLaja', handle: 'CXLdotcom' },
    { name: 'DanMartell', handle: 'DanMartell' }
  ];
  
  const results = {};
  for (const chan of saasChannels) {
    const ids = await getChannelVideos(chan.handle);
    results[chan.name] = ids;
  }
  
  console.log('Results:', JSON.stringify(results, null, 2));
}

main();
