# Project Structure (for reference, created automatically by file paths)
job6/
├── src/
│   ├── components/
│   │   ├── JobList.js
│   │   ├── EmailFetcher.js
│   │   ├── VideoSuggestions.js
│   │   ├── CompanyInfo.js
│   │   ├── Subscribe.js
│   ├── App.js
│   ├── index.css
├── backend/
│   ├── routes/
│   │   ├── fetch-emails.js
│   │   ├── youtube-videos.js
│   │   ├── company-info.js
│   │   ├── stripe.js
│   ├── server.js
│   ├── .env
├── tailwind.config.js
├── package.json

# File: src/App.js
# Path: src/App.js
import React from 'react';
import JobList from './components/JobList';
import EmailFetcher from './components/EmailFetcher';
import VideoSuggestions from './components/VideoSuggestions';
import CompanyInfo from './components/CompanyInfo';
import Subscribe from './components/Subscribe';
const App = () => {
  const sampleJob = { company: 'Google', title: 'Software Engineer' };
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">JobGrokker</h1>
      <Subscribe />
      <EmailFetcher />
      <JobList />
      <VideoSuggestions jobTitle={sampleJob.title} />
      <CompanyInfo company={sampleJob.company} />
    </div>
  );
};
export default App;

# File: src/components/JobList.js
# Path: src/components/JobList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const statusColors = {
    applied: 'bg-blue-200',
    interviewed: 'bg-orange-200',
    offer: 'bg-green-200',
    rejected: 'bg-gray-200',
  };
  useEffect(() => {
    axios.get('http://localhost:3001/jobs').then(res => setJobs(res.data));
  }, []);
  return (
    <div className="grid grid-cols-4 gap-4">
      {['applied', 'interviewed', 'offer', 'rejected'].map(status => (
        <div key={status} className="border p-2">
          <h2 className="text-lg font-bold">{status.toUpperCase()}</h2>
          {jobs
            .filter(job => job.status === status)
            .map(job => (
              <div key={job.id} className={`${statusColors[job.status]} p-2 mb-2 rounded`}>
                {job.company} - {job.title}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};
export default JobList;

# File: src/components/EmailFetcher.js
# Path: src/components/EmailFetcher.js
import React, { useState } from 'react';
import axios from 'axios';
const EmailFetcher = () => {
  const [emails, setEmails] = useState([]);
  const fetchEmails = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/fetch-emails');
      setEmails(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="p-4">
      <button onClick={fetchEmails} className="bg-blue-500 text-white p-2 rounded">
        Fetch Job Emails
      </button>
      {emails.map((email, i) => (
        <div key={i} className="p-2 border my-2">
          {email.company} - {email.job_title} ({email.date})
        </div>
      ))}
    </div>
  );
};
export default EmailFetcher;

# File: src/components/VideoSuggestions.js
# Path: src/components/VideoSuggestions.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
const VideoSuggestions = ({ jobTitle }) => {
  const [videos, setVideos] = useState([]);
  useEffect(() => {
    if (jobTitle) {
      axios.post('http://localhost:3001/api/youtube-videos', { jobTitle })
        .then(res => setVideos(res.data))
        .catch(err => console.error(err));
    }
  }, [jobTitle]);
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold">Interview Prep for {jobTitle}</h2>
      {videos.map((video, i) => (
        <a key={i} href={video.url} target="_blank" rel="noopener noreferrer" className="block text-blue-500">
          {video.title}
        </a>
      ))}
    </div>
  );
};
export default VideoSuggestions;

# File: src/components/CompanyInfo.js
# Path: src/components/CompanyInfo.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
const CompanyInfo = ({ company }) => {
  const [info, setInfo] = useState({});
  useEffect(() => {
    if (company) {
      axios.post('http://localhost:3001/api/company-info', { company })
        .then(res => setInfo(res.data))
        .catch(err => console.error(err));
    }
  }, [company]);
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold">{company} Info</h2>
      <p>Mission: {info.mission || 'Loading...'}</p>
      <p>Size: {info.size || 'Loading...'}</p>
      <p>Culture: {info.culture || 'Loading...'}</p>
      <p>News: {info.news || 'Loading...'}</p>
    </div>
  );
};
export default CompanyInfo;

# File: src/components/Subscribe.js
# Path: src/components/Subscribe.js
import React from 'react';
import axios from 'axios';
const Subscribe = () => {
  const handleSubscribe = async () => {
    try {
      const res = await axios.post('http://localhost:3001/api/create-checkout-session');
      window.location = res.data.id;
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <button onClick={handleSubscribe} className="bg-green-500 text-white p-2 rounded mb-4">
      Upgrade to Premium ($5/month)
    </button>
  );
};
export default Subscribe;

# File: src/index.css
# Path: src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;

# File: tailwind.config.js
# Path: tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};

# File: package.json
# Path: package.json
{
  "name": "jobgrokker",
  "version": "0.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.7.2"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}

# File: backend/server.js
# Path: backend/server.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const db = new sqlite3.Database('jobs.db');
db.run(`CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company TEXT, title TEXT, status TEXT, date_applied TEXT, job_url TEXT
)`);
app.get('/jobs', (req, res) => {
  db.all('SELECT * FROM jobs', (err, rows) => res.json(rows));
});
app.post('/jobs', (req, res) => {
  const { company, title, status, date_applied, job_url } = req.body;
  db.run(
    'INSERT INTO jobs (company, title, status, date_applied, job_url) VALUES (?, ?, ?, ?, ?)',
    [company, title, status, date_applied, job_url],
    function (err) {
      res.json({ id: this.lastID });
    }
  );
});
const emailRouter = require('./routes/fetch-emails');
const youtubeRouter = require('./routes/youtube-videos');
const companyRouter = require('./routes/company-info');
const stripeRouter = require('./routes/stripe');
app.use('/api', emailRouter);
app.use('/api', youtubeRouter);
app.use('/api', companyRouter);
app.use('/api', stripeRouter);
app.listen(3001, () => console.log('Server running on port 3001'));

# File: backend/routes/fetch-emails.js
# Path: backend/routes/fetch-emails.js
const { google } = require('googleapis');
const axios = require('axios');
const express = require('express');
const router = express.Router();
const db = new sqlite3.Database('jobs.db');
router.get('/fetch-emails', async (req, res) => {
  try {
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );
    oauth2Client.setCredentials({ access_token: 'user_access_token' }); // Replace with OAuth token
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
    const response = await gmail.users.messages.list({ userId: 'me', q: 'from:careers' });
    const emails = await Promise.all(
      response.data.messages.slice(0, 5).map(async msg => {
        const email = await gmail.users.messages.get({ userId: 'me', id: msg.id });
        const subject = email.data.payload.headers.find(h => h.name === 'Subject').value;
        const grokResponse = await axios.post('https://api.x.ai/v1/chat/completions', {
          model: 'grok-3',
          messages: [{
            role: 'user',
            content: `Extract company, job_title, and date from this email subject: "${subject}" in JSON format.`
          }],
          headers: { 'Authorization': `Bearer ${process.env.GROK_API_KEY}` }
        });
        const data = JSON.parse(grokResponse.data.choices[0].message.content);
        db.run(
          'INSERT INTO jobs (company, title, status, date_applied, job_url) VALUES (?, ?, ?, ?, ?)',
          [data.company, data.job_title, 'applied', data.date, ''],
          () => {}
        );
        return data;
      })
    );
    res.json(emails);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;

# File: backend/routes/youtube-videos.js
# Path: backend/routes/youtube-videos.js
const axios = require('axios');
const express = require('express');
const router = express.Router();
router.post('/youtube-videos', async (req, res) => {
  try {
    const { jobTitle } = req.body;
    const response = await axios.post('https://api.x.ai/v1/chat/completions', {
      model: 'grok-3',
      messages: [{
        role: 'user',
        content: `Search YouTube for top 5 interview prep videos for "${jobTitle}" and return titles and URLs in JSON format.`
      }],
      headers: { 'Authorization': `Bearer ${process.env.GROK_API_KEY}` }
    });
    res.json(JSON.parse(response.data.choices[0].message.content));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;

# File: backend/routes/company-info.js
# Path: backend/routes/company-info.js
const axios = require('axios');
const express = require('express');
const router = express.Router();
router.post('/company-info', async (req, res) => {
  try {
    const { company } = req.body;
    const response = await axios.post('https://api.x.ai/v1/chat/completions', {
      model: 'grok-3',
      messages: [{
        role: 'user',
        content: `Search X and web for ${company}’s mission, size, culture, and recent news in JSON format.`
      }],
      headers: { 'Authorization': `Bearer ${process.env.GROK_API_KEY}` }
    });
    res.json(JSON.parse(response.data.choices[0].message.content));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;

# File: backend/routes/stripe.js
# Path: backend/routes/stripe.js
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const express = require('express');
const router = express.Router();
router.post('/create-checkout-session', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price: 'price_xxx', // Replace with Stripe price ID
        quantity: 1,
      }],
      mode: 'subscription',
      success_url: 'http://localhost:3000/success',
      cancel_url: 'http://localhost:3000/cancel',
    });
    res.json({ id: session.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;

# File: backend/.env
# Path: backend/.env
GROK_API_KEY=your_api_key_here
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REDIRECT_URI=http://localhost:3001/oauth2callback
STRIPE_SECRET_KEY=your_stripe_key

# File: backend/package.json
# Path: backend/package.json
{
  "name": "jobgrokker-backend",
  "version": "1.0.0",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "sqlite3": "^5.1.6",
    "googleapis": "^140.0.0",
    "axios": "^1.7.2",
    "dotenv": "^16.0.3",
    "stripe": "^16.8.0",
    "cors": "^2.8.5"
  }
}
