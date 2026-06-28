import { useState, useEffect } from 'react';

const BASE = 'https://api.github.com';

async function tryFetch(path) {
  // 同时尝试多个来源
  const urls = [
    `${BASE}${path}`,
    `https://gh-proxy.com/${BASE}${path}`,
  ];
  for (const url of urls) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) return await res.json();
    } catch {
      continue;
    }
  }
  return null;
}

export function useGitHub(username) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!username) return;
    setLoading(true);

    Promise.all([
      tryFetch(`/users/${username}`),
      tryFetch(`/users/${username}/repos?sort=updated&per_page=6&type=owner`),
    ])
      .then(([profileData, reposData]) => {
        if (profileData) setProfile(profileData);
        if (reposData) {
          const sorted = reposData.sort((a, b) => b.stargazers_count - a.stargazers_count);
          setRepos(sorted.slice(0, 6));
        }
      })
      .finally(() => setLoading(false));
  }, [username]);

  const fallbackProfile = {
    login: username,
    public_repos: repos.length || 0,
    followers: 0,
    following: 0,
    avatar_url: '',
    html_url: `https://github.com/${username}`,
  };

  return {
    profile: profile || fallbackProfile,
    repos,
    loading,
  };
}
