import { useState, useEffect, useCallback } from 'react';

const GITHUB_API = 'https://api.github.com';

async function tryFetch(urls) {
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch {}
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

    // 先试直连，再试代理
    const directUrl = `${GITHUB_API}/users/${username}`;
    const proxyUrl = `https://gh-proxy.com${GITHUB_API}/users/${username}`;

    tryFetch([directUrl, proxyUrl]).then((data) => {
      if (data) setProfile(data);
    });

    const reposDirect = `${GITHUB_API}/users/${username}/repos?sort=updated&per_page=6&type=owner`;
    const reposProxy = `https://gh-proxy.com${GITHUB_API}/users/${username}/repos?sort=updated&per_page=6&type=owner`;

    tryFetch([reposDirect, reposProxy]).then((data) => {
      if (data) {
        const sorted = data.sort((a, b) => b.stargazers_count - a.stargazers_count);
        setRepos(sorted.slice(0, 6));
      }
    }).finally(() => {
      setLoading(false);
    });
  }, [username]);

  const fallbackProfile = {
    login: username,
    public_repos: 0,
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
