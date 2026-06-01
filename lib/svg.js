function generateSVG({
  username,
  commits,
  pullRequests,
  issues,
  stars,
  contributedTo
}) {

  const score =
    commits * 0.4 +
    pullRequests * 5 +
    issues * 2 +
    stars * 0.5 +
    contributedTo * 10;

  const progress = Math.min(
    100,
    Math.round((score / 1500) * 100)
  );

  const progressWidth =
    (560 * progress) / 100;

  function getGrade(score) {
    if (score >= 1500) return "A+";
    if (score >= 1000) return "A";
    if (score >= 700) return "B+";
    if (score >= 400) return "B";
    return "C";
  }

  const grade = getGrade(score);

  return `
<svg
width="800"
height="650"
viewBox="0 0 800 650"
xmlns="http://www.w3.org/2000/svg">

<defs>

<linearGradient id="grad">
  <stop offset="0%" stop-color="#60a5fa"/>
  <stop offset="100%" stop-color="#4ade80"/>
</linearGradient>

<filter id="glow">
  <feGaussianBlur stdDeviation="4"/>
</filter>

</defs>

<!-- Background -->

<rect
width="800"
height="650"
rx="22"
fill="#020817"/>

<!-- Header -->

<rect
width="800"
height="70"
rx="22"
fill="#111827"/>

<circle cx="30" cy="35" r="8" fill="#ff5f56"/>
<circle cx="58" cy="35" r="8" fill="#ffbd2e"/>
<circle cx="86" cy="35" r="8" fill="#27c93f"/>

<text
x="120"
y="43"
fill="#94a3b8"
font-size="22"
font-family="monospace">
dev_activity.log
</text>

<!-- Username -->

<text
x="30"
y="130"
fill="#60a5fa"
font-size="42"
font-weight="bold"
font-family="monospace">
@${username}
</text>

<!-- Commits -->

<text
x="30"
y="200"
fill="#a855f7"
font-size="28">
☆
</text>

<text
x="70"
y="200"
fill="#ffffff"
font-size="22"
font-family="monospace">
COMMITS
</text>

<text
x="760"
y="200"
text-anchor="end"
fill="#4ade80"
font-size="24"
font-weight="bold"
font-family="monospace">
${commits.toLocaleString()}
</text>

<!-- PRs -->

<text
x="30"
y="250"
fill="#22d3ee"
font-size="28">
↗
</text>

<text
x="70"
y="250"
fill="#ffffff"
font-size="22"
font-family="monospace">
PULL REQUESTS
</text>

<text
x="760"
y="250"
text-anchor="end"
fill="#4ade80"
font-size="24"
font-weight="bold"
font-family="monospace">
${pullRequests}
</text>

<!-- Stars -->

<text
x="30"
y="300"
fill="#facc15"
font-size="28">
★
</text>

<text
x="70"
y="300"
fill="#ffffff"
font-size="22"
font-family="monospace">
STARS
</text>

<text
x="760"
y="300"
text-anchor="end"
fill="#4ade80"
font-size="24"
font-weight="bold"
font-family="monospace">
${stars}
</text>

<!-- Issues -->

<text
x="30"
y="350"
fill="#ec4899"
font-size="28">
!
</text>

<text
x="70"
y="350"
fill="#ffffff"
font-size="22"
font-family="monospace">
ISSUES
</text>

<text
x="760"
y="350"
text-anchor="end"
fill="#4ade80"
font-size="24"
font-weight="bold"
font-family="monospace">
${issues}
</text>

<!-- Contributed To -->

<text
x="30"
y="400"
fill="#c084fc"
font-size="28">
⌘
</text>

<text
x="70"
y="400"
fill="#ffffff"
font-size="22"
font-family="monospace">
CONTRIBUTED TO (REPOSITORIES)
</text>

<text
x="760"
y="400"
text-anchor="end"
fill="#4ade80"
font-size="24"
font-weight="bold"
font-family="monospace">
${contributedTo}
</text>

<!-- Divider -->

<line
x1="30"
y1="440"
x2="760"
y2="440"
stroke="#334155"
stroke-width="1"
stroke-dasharray="8 8"
/>

<!-- Contribution Score -->

<text
x="30"
y="500"
fill="#60a5fa"
font-size="28">
□
</text>

<text
x="70"
y="500"
fill="#ffffff"
font-size="22"
font-family="monospace">
CONTRIBUTION SCORE
</text>

<text
x="760"
y="500"
text-anchor="end"
fill="#4ade80"
font-size="34"
font-weight="bold"
font-family="monospace">
${grade}
</text>

<!-- Progress Bar -->

<rect
x="30"
y="540"
width="560"
height="16"
rx="8"
fill="#1e293b"/>

<rect
x="30"
y="540"
width="${progressWidth}"
height="16"
rx="8"
fill="url(#grad)"/>

<text
x="760"
y="558"
text-anchor="end"
fill="#4ade80"
font-size="26"
font-weight="bold"
font-family="monospace">
${progress}%
</text>

<!-- Divider -->

<line
x1="30"
y1="590"
x2="760"
y2="590"
stroke="#334155"
stroke-width="1"
stroke-dasharray="8 8"
/>

<!-- Status -->

<circle
cx="40"
cy="620"
r="10"
fill="#4ade80"
filter="url(#glow)"
/>

<text
x="70"
y="630"
fill="#4ade80"
font-size="26"
font-weight="bold"
font-family="monospace">
ACTIVE CONTRIBUTOR
</text>

</svg>
`;
}

module.exports = {
  generateSVG
};