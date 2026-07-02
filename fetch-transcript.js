require('dotenv').config();
const axios = require('axios');
const fs = require('fs');
const path = require('path');

// Get the API key from environment variables
const API_KEY = process.env.SUPADATA_API_KEY;

// List of high-signal YouTube videos from B2B SaaS experts to process
// We can define multiple videos here to fetch automatically
const videosToProcess = [
  {
    author: 'jason-lemkin',
    videoId: 'dF_RcN4BkQU',
    title: 'saas-scaling-playbook-2026'
  },
  {
    author: 'chris-walker',
    videoId: 'YdEpv0ZAP10',
    title: 'linkedin-demand-generation-strategy'
  },
  {
    author: 'guillaume-moubeche',
    videoId: 'VngVZz3uEMc',
    title: 'lemlytics-b2b-growth-strategy'
  },
  {
    author: 'peep-laja',
    videoId: 'xjOdYFxGdU4',
    title: 'b2b-messaging-and-positioning'
  },
  {
    author: 'dan-martell',
    videoId: 'oB5zo5G7KRg',
    title: 'b2b-saas-scaling-systems'
  }
];

async function fetchAndSaveTranscript({ author, videoId, title }) {
  const url = `https://api.supadata.ai/v1/youtube/transcript?videoId=${videoId}`;
  
  try {
    console.log(`Requesting transcript from Supadata for ${author}: ${title} (${videoId})...`);
    
    if (!API_KEY || API_KEY === 'your_actual_api_key_here') {
      throw new Error("SUPADATA_API_KEY is not configured or still has the placeholder value in your .env file.");
    }

    const response = await axios.get(url, {
      headers: {
        'x-api-key': API_KEY
      }
    });

    // Supadata returns an array of segment blocks: [{ text: "...", offset: 0 }, ...]
    const transcriptData = response.data.content;
    
    if (!transcriptData || !Array.isArray(transcriptData)) {
      throw new Error("Invalid response format from Supadata API (expected an array of segments in 'content')");
    }

    const fullText = transcriptData.map(segment => segment.text).join(' ');
    
    const outputDir = path.join(__dirname, 'research', 'youtube-transcripts');
    
    // Ensure the output directory exists
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const fileName = `${author}-${title}.txt`;
    fs.writeFileSync(path.join(outputDir, fileName), fullText, 'utf-8');
    console.log(`✓ Saved: ${fileName}`);
  } catch (error) {
    console.error(`Failed to fetch video ${videoId}:`, error.message);
    if (error.response) {
      console.error(`API Response status: ${error.response.status}`);
      console.error(JSON.stringify(error.response.data));
    }
  }
}

async function runPipeline() {
  if (!API_KEY || API_KEY === 'your_actual_api_key_here') {
    console.error("Error: SUPADATA_API_KEY is missing or unconfigured in your .env file.");
    console.error("Please edit your .env file in the project root and add your actual Supadata API key.");
    process.exit(1);
  }

  console.log("Starting YouTube transcript collection pipeline...");
  for (const video of videosToProcess) {
    await fetchAndSaveTranscript(video);
  }
  console.log("Transcript collection process finished.");
}

runPipeline();
