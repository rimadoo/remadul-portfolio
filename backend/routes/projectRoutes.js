import express from 'express';

const router = express.Router();

/**
 * GET /api/projects?username=rimadoo
 * Fetches GitHub repos and optionally merges live Vercel deployment URLs.
 */
router.get('/', async (req, res) => {
  const username = (req.query.username || process.env.GITHUB_USERNAME || 'rimadoo').trim();
  const vercelToken = process.env.VERCEL_TOKEN;

  try {
    const ghRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12`,
      { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'remadul-portfolio' } }
    );

    if (!ghRes.ok) {
      return res.status(ghRes.status).json({ error: `GitHub API returned ${ghRes.status}` });
    }

    const repos = await ghRes.json();

    let vercelProjects = [];
    if (vercelToken) {
      const vRes = await fetch('https://api.vercel.com/v9/projects', {
        headers: { Authorization: `Bearer ${vercelToken}` }
      });
      if (vRes.ok) {
        const vData = await vRes.json();
        vercelProjects = vData.projects || [];
      }
    }

    const enriched = repos.map((repo) => {
      const match = vercelProjects.find(
        (vp) => vp.name.toLowerCase() === repo.name.toLowerCase()
      );
      const vercelUrl = match?.targets?.production?.alias?.[0]
        ? `https://${match.targets.production.alias[0]}`
        : '';

      return {
        ...repo,
        homepage: repo.homepage || vercelUrl
      };
    });

    return res.status(200).json({ username, projects: enriched });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch projects.' });
  }
});

export default router;
