export type PullRequest = { title: string; url: string; repo: string; mergedAt: Date };

// `is:public` matters: a token with wider access must never put private titles on the site.
const QUERY = "is:pr is:merged is:public author:MounirDhahri -repo:MounirDhahri/mounirdhahri.github.io";

export async function mergedPullRequests(limit = 6): Promise<PullRequest[]> {
  const token = process.env.GITHUB_TOKEN;
  const params = new URLSearchParams({ q: QUERY, sort: "updated", order: "desc", per_page: "30" });
  try {
    const response = await fetch(`https://api.github.com/search/issues?${params}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    const { items } = await response.json();
    return items
      .map((item: any) => ({
        title: item.title,
        url: item.html_url,
        repo: item.repository_url.split("/repos/")[1],
        mergedAt: new Date(item.pull_request.merged_at),
      }))
      .sort((a: PullRequest, b: PullRequest) => b.mergedAt.valueOf() - a.mergedAt.valueOf())
      .slice(0, limit);
  } catch (error) {
    console.warn("Skipping recent pull requests:", error);
    return [];
  }
}
