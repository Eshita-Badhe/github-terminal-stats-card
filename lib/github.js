const axios = require("axios");

async function getGithubStats(username) {
  const query = `
    query($login: String!) {
    user(login: $login) {

        contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        }

        repositories(
        ownerAffiliations: OWNER
        first: 100
        ) {
        totalCount

        nodes {
            stargazerCount
        }
        }

        repositoriesContributedTo(
            first: 100
            contributionTypes: [COMMIT, PULL_REQUEST, ISSUE]
        ) {
            totalCount
        }
    }
    }
    `;

    const response = await axios.post(
        "https://api.github.com/graphql",
        {
        query,
        variables: {
            login: username
        }
        },
        {
        headers: {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`
        }
        }
    );

    const user = response.data.data.user;

    const stars =
    user.repositories.nodes.reduce(
        (sum, repo) => sum + repo.stargazerCount,
        0
    );

    const commits =
    user.contributionsCollection.totalCommitContributions;

    const pullRequests =
    user.contributionsCollection.totalPullRequestContributions;

    const issues =
    user.contributionsCollection.totalIssueContributions;

    const contributedTo =
    user.repositoriesContributedTo.totalCount + user.repositories.totalCount;

    return {
    commits,
    pullRequests,
    issues,
    stars,
    contributedTo
    };
}

module.exports = {
  getGithubStats
};