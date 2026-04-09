const starterPosts = [
  {
    body: "I had a really overwhelming day, but taking a walk and talking to a friend helped me feel a little lighter.",
    sentiment: "positive",
    summary: "Hopeful recovery after a difficult day"
  },
  {
    body: "I am trying to build better sleep habits. Does anyone have a calming night routine that actually works?",
    sentiment: "neutral",
    summary: "Seeking practical support and healthy routines"
  },
  {
    body: "Everything feels heavy right now. I do not want advice, I just want to say that today has been hard.",
    sentiment: "negative",
    summary: "Vulnerable expression needing empathy, not pressure"
  }
];

const postInput = document.getElementById('postInput');
const publishBtn = document.getElementById('publishBtn');
const clearBtn = document.getElementById('clearBtn');
const resetFeedBtn = document.getElementById('resetFeedBtn');
const feedList = document.getElementById('feedList');
const openComposer = document.getElementById('openComposer');
const template = document.getElementById('postTemplate');
const STORAGE_KEY = 'mentasocial-demo-posts';

function loadPosts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(starterPosts));
    return starterPosts;
  }
  try {
    return JSON.parse(saved);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(starterPosts));
    return starterPosts;
  }
}

function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function classifySentiment(text) {
  const lower = text.toLowerCase();
  const positiveTerms = ['better', 'lighter', 'hope', 'grateful', 'calm', 'safe', 'good', 'supported', 'healing', 'helped'];
  const negativeTerms = ['hard', 'overwhelming', 'heavy', 'anxious', 'alone', 'stressed', 'tired', 'lost', 'sad', 'hopeless'];

  const positiveHits = positiveTerms.filter(term => lower.includes(term)).length;
  const negativeHits = negativeTerms.filter(term => lower.includes(term)).length;

  if (negativeHits > positiveHits) return 'negative';
  if (positiveHits > negativeHits) return 'positive';
  return 'neutral';
}

function summarize(text) {
  const trimmed = text.replace(/\s+/g, ' ').trim();
  if (trimmed.length <= 64) return trimmed;
  return trimmed.slice(0, 61) + '...';
}

function sentimentLabel(sentiment) {
  if (sentiment === 'positive') return 'Supportive sentiment';
  if (sentiment === 'negative') return 'Needs empathetic care';
  return 'Reflective / neutral';
}

function renderPosts() {
  const posts = loadPosts();
  feedList.innerHTML = '';

  posts.slice().reverse().forEach(post => {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector('.post-card');
    const sentimentPill = fragment.querySelector('.sentiment-pill');
    const body = fragment.querySelector('.post-body');
    const summary = fragment.querySelector('.summary-label');

    sentimentPill.classList.add(post.sentiment);
    sentimentPill.textContent = sentimentLabel(post.sentiment);
    body.textContent = post.body;
    summary.textContent = 'Summary: ' + post.summary;

    feedList.appendChild(card);
  });
}

publishBtn.addEventListener('click', () => {
  const value = postInput.value.trim();
  if (!value) return;

  const posts = loadPosts();
  posts.push({
    body: value,
    sentiment: classifySentiment(value),
    summary: summarize(value)
  });
  savePosts(posts);
  postInput.value = '';
  renderPosts();
});

clearBtn.addEventListener('click', () => {
  postInput.value = '';
  postInput.focus();
});

resetFeedBtn.addEventListener('click', () => {
  savePosts(starterPosts);
  renderPosts();
});

openComposer.addEventListener('click', () => {
  document.getElementById('feed').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => postInput.focus(), 400);
});

renderPosts();
