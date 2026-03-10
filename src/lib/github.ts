export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  topics: string[];
}

const GITHUB_USERNAME = "hiba-0325";

const FEATURED_REPOS = [
  "voxai",
  "BrightMind",
  "Fashio",
  "mendiv-next-chapter-design",
  "x-clone",
  "google-sign-up",
];

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&type=owner`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch repositories");
  }

  const repos: GitHubRepo[] = await res.json();

  return repos
    .filter((repo) => FEATURED_REPOS.includes(repo.name))
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
}
