# Updating the circuit editor pin

[Sync Phy-Engine-Web](../.github/workflows/sync-phy-engine-web.yml) runs once a day at 03:43 UTC and accepts **Run workflow** on `main`. It proposes the latest public `wsxiaolin/Phy-Engine-Web` default `main` commit as the only change to `vendor/phy-engine-web` and commits directly to `main` with the workflow's own `GITHUB_TOKEN`. There is no pull request, no GitHub App and no stored secret; no upstream checkout, install or build runs in the sync.

The push uses `GITHUB_TOKEN`, which does not start `push`-triggered workflows, so the workflow dispatches [Deploy](../.github/workflows/build.yml) explicitly. Deploy builds the editor and portal and publishes the result as usual.

An identical upstream and pinned revision does nothing. An unknown commit, a non-forward move or a malformed submodule entry stops the run without touching `main`.

If a run is interrupted, start **Sync Phy-Engine-Web** again on current `main`. To pause the automation, disable the workflow in the Actions tab.
