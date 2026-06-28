import { useState, useEffect, useCallback } from 'react';

const GITHUB_API = 'https://api.github.com';

export function useGitHub(username) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async () => {
    if (!username) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${GITHUB_API}/users/${username}`);
      if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
      const data = await res.json();
      setProfile(data);
    } catch (err) {
      setError(err.message);
      console.warn('GitHub fetch failed, using fallback data');
    } finally {
      setLoading(false);
    }
  }, [username]);

  const fetchRepos = useCallback(async () => {
    if (!username) return;
    try {
      const res = await fetch(
        `${GITHUB_API}/users/${username}/repos?sort=updated&per_page=6&type=owner`
      );
      if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
      const data = await res.json();
      // 按 stars 排序，取前6个
      const sorted = data.sort((a, b) => b.stargazers_count - a.stargazers_count);
      setRepos(sorted.slice(0, 6));
    } catch (err) {
      console.warn('GitHub repos fetch failed');
    }
  }, [username]);

  useEffect(() => {
    fetchProfile();
    fetchRepos();
  }, [fetchProfile, fetchRepos]);

  // 如果没有真实数据，返回默认占位数据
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
    error,
  };
}
