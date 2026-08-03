# B2B SaaS Research Project: LinkedIn Organic Content Strategy

This repository contains a structured, high-signal research dataset analyzing how top-tier B2B SaaS founders, CMOs, and operators leverage organic LinkedIn distribution to drive inbound pipeline, demand generation, and brand equity.

---

## 📂 Repository Directory Map

* [PLAYBOOK.md](file:///c:/xampp/htdocs/b2b-saas-research/PLAYBOOK.md) - **Master Playbook & SOP**: End-to-end framework, step-by-step SOP, source-cited recommendations, expert debate teardowns, rejected ideas, original ideas, and critical expert evaluations.
* [README.md](file:///c:/xampp/htdocs/b2b-saas-research/README.md) - Project overview, selection methodology, and setup guide.
* [research/sources.md](file:///c:/xampp/htdocs/b2b-saas-research/research/sources.md) - Master directory of the 10 selected experts, complete with social links, strategic domains, collection dates, and detailed annotations.
* [research/linkedin-posts/](file:///c:/xampp/htdocs/b2b-saas-research/research/linkedin-posts/) - Curated, high-value LinkedIn posts and tactical copywriting frameworks, broken down by author.
* [research/youtube-transcripts/](file:///c:/xampp/htdocs/b2b-saas-research/research/youtube-transcripts/) - Complete text transcripts of strategy breakdowns fetched via the Supadata API.
* [fetch-transcript.js](file:///c:/xampp/htdocs/b2b-saas-research/fetch-transcript.js) - Automated Node.js pipeline script querying the Supadata YouTube transcript API.
* [find-videos.js](file:///c:/xampp/htdocs/b2b-saas-research/find-videos.js) - Helper script to scrape recent video IDs from YouTube channels using public handles.

---

## 🎯 Why This Topic?

Organic LinkedIn distribution has emerged as the primary pipeline engine for high-growth B2B SaaS companies. With performance marketing channels (Google/Meta Ads) suffering from hyper-inflation and declining click-through rates, SaaS companies must build owned distribution networks. 

This research project studies the exact blueprints used by practitioners who have successfully scaled SaaS ARR through organic platform networks.

---

## 🔬 Selection Methodology

Rather than selecting generic "influencers" or content templates, the 10 experts in this repository were selected based on **proven execution**. They represent three key B2B growth personas:
1. **Active Founders/CEOs:** (Jason Lemkin, Guillaume Moubeche, Peep Laja, Dan Martell) who have scaled their companies to €10M+ ARR using their personal brands.
2. **Growth Advisors/CMOs:** (Elena Verna, Amanda Natividad, Katelyn Bourgoin) who design growth programs for top SaaS platforms (Miro, Amplitude, SparkToro).
3. **Pioneering Practitioners:** (Justin Welsh, Chris Walker, Nick Bennett) who built the frameworks for solopreneurship, Demand Generation, and Creator-Led Growth (CLG).

---

## ⚙️ Automated Collection Setup & Execution

The repository includes automated scripting tools to fetch transcripts of high-signal YouTube video deep-dives from these experts.

### Prerequisites
Make sure you have Node.js installed on your system.

### 1. Installation
Install project dependencies:
```bash
npm install
```

### 2. Configuration
Create a `.env` file in the root directory (already ignored in `.gitignore`) and insert your Supadata API key:
```env
SUPADATA_API_KEY=your_supadata_api_key_here
```

### 3. Discover Videos
Run the helper script to scan channels and print recent video IDs:
```bash
node find-videos.js
```

### 4. Fetch Transcripts
Run the collection pipeline to fetch and save transcripts to `/research/youtube-transcripts/`:
```bash
node fetch-transcript.js
```

---

## 💡 Core Strategic Takeaways

This research reveals four primary pillars of modern B2B SaaS organic marketing:

1. **Zero-Click Content:** Social algorithms actively suppress links redirecting users away from the app. High-signal creators publish the entire value proposition natively within the post text and place links optionally in the comments.
2. **The Hub & Spoke System:** Scale distribution by creating one weekly deep-dive piece of IP (e.g. a newsletter or video) and programmatically slicing it into 10+ social assets (text posts, carousels, threads).
3. **Demand Creation vs. Capture:** Gating content to collect cold leads is dying. Successful brands ungate their content to build brand affinity, driving high-intent inbound demos when the buyer faces the relevant pain.
4. **Creator-Led Growth (CLG):** Buyers trust practitioners over logos. SaaS companies scale faster by building advocacy networks around founders and employee creators.
