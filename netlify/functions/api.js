// Netlify Function to handle API routes
import express from 'express';
import serverless from 'serverless-http';

const app = express();

// Configure middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware for Netlify
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Tenor API integration
const TENOR_API_KEY = process.env.TENOR_API_KEY || 'AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ';
const TENOR_BASE_URL = 'https://tenor.googleapis.com/v2';

async function fetchTenorGifs(query = 'cat', limit = 20, pos = '') {
  try {
    const searchQuery = `${query} cat`; // Always include 'cat' to ensure cat GIFs
    const url = `${TENOR_BASE_URL}/search?q=${encodeURIComponent(searchQuery)}&key=${TENOR_API_KEY}&limit=${limit}&pos=${pos}&contentfilter=medium&media_filter=gif`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (!data.results) {
      throw new Error('No results from Tenor API');
    }
    
    return data.results.map(gif => ({
      id: `tenor_${gif.id}`,
      title: gif.content_description || 'Cat GIF',
      imageUrl: gif.media_formats?.gif?.url || gif.media_formats?.tinygif?.url,
      category: query.toUpperCase(),
      rating: Math.floor(Math.random() * 5) + 1,
      tags: gif.tags || ['cat'],
      viewCount: Math.floor(Math.random() * 10000) + 100
    }));
  } catch (error) {
    console.error('Tenor API Error:', error);
    return [];
  }
}

// Mock categories for demo
const categories = [
  { id: 1, name: "FUNNY", count: 1500 },
  { id: 2, name: "CUTE", count: 1200 },
  { id: 3, name: "GRUMPY", count: 800 },
  { id: 4, name: "SLEEPY", count: 600 },
  { id: 5, name: "DANCING", count: 400 },
  { id: 6, name: "KEYBOARD", count: 300 },
  { id: 7, name: "LASER", count: 250 },
  { id: 8, name: "BOX", count: 200 }
];

// API Routes
app.get('/api/stats', (req, res) => {
  res.json({
    totalMemes: 8,
    categories: categories.length,
    favorites: 0,
    online: true
  });
});

app.get('/api/categories', (req, res) => {
  res.json(categories);
});

app.get('/api/memes', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const memes = await fetchTenorGifs('cat', parseInt(limit));
    
    res.json({
      memes,
      hasMore: memes.length === parseInt(limit),
      total: memes.length
    });
  } catch (error) {
    console.error('Error fetching memes:', error);
    res.status(500).json({ error: 'Failed to fetch memes' });
  }
});

app.get('/api/memes/search', async (req, res) => {
  try {
    const { q } = req.query;
    const memes = await fetchTenorGifs(q || 'cat', 20);
    res.json(memes);
  } catch (error) {
    console.error('Error searching memes:', error);
    res.status(500).json({ error: 'Failed to search memes' });
  }
});

app.get('/api/memes/random', async (req, res) => {
  try {
    const randomQueries = ['funny cat', 'cute cat', 'grumpy cat', 'sleepy cat', 'dancing cat'];
    const randomQuery = randomQueries[Math.floor(Math.random() * randomQueries.length)];
    const memes = await fetchTenorGifs(randomQuery, 1);
    
    if (memes.length > 0) {
      res.json(memes[0]);
    } else {
      res.status(404).json({ error: 'No random meme found' });
    }
  } catch (error) {
    console.error('Error fetching random meme:', error);
    res.status(500).json({ error: 'Failed to fetch random meme' });
  }
});

// Image proxy for CORS
app.get('/api/proxy-image', async (req, res) => {
  const { url } = req.query;
  
  try {
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    
    res.set({
      'Content-Type': response.headers.get('content-type'),
      'Cache-Control': 'public, max-age=31536000'
    });
    
    res.send(Buffer.from(buffer));
  } catch (error) {
    res.status(500).json({ error: 'Failed to proxy image' });
  }
});

// Export the serverless function
export const handler = serverless(app);