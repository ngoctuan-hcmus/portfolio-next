export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
};

export type GitHubReposResult = {
  repos: GitHubRepo[];
  error: string | null;
};

export async function getGitHubRepos(username: string): Promise<GitHubReposResult> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
      {
        next: { revalidate: 600 },
        headers: {
          Accept: 'application/vnd.github+json',
        },
      },
    );

    if (!res.ok) {
      return { repos: [], error: `GitHub API trả về mã HTTP ${res.status}` };
    }

    const data: unknown = await res.json();
    if (!Array.isArray(data)) {
      return { repos: [], error: 'Dữ liệu trả về từ GitHub không hợp lệ' };
    }

    return { repos: data as GitHubRepo[], error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Lỗi kết nối mạng';
    return { repos: [], error: message };
  }
}