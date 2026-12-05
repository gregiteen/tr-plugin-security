# Local quick-start evidence

- Date: 2026-11-21
- Source: `287e0e1` plus the existing working tree.
- Scenario: Owner guided-device tests with injected collectors and a fictional CLI label

From the owner checkout:

```sh
node --test test/devices.test.mjs
```

Exit 0, 6 passed. The fixtures checked unverified manual coverage, bounded Android and Windows reports, and rejection of invented proof.

Device and platform behavior used fixtures. No connected device, production host posture, website, remote fleet, Auth store, or permission repair was checked.

![Security guided device review fixtures showing the captured command and results](local-quick-start.png)

The PNG renders captured command output. It does not show a signed-in dashboard or live service.

[Owner quick start](../../../../../README.md#quick-start)
 · [Project tracker](../SECURITY_CARD_PROJECT_TRACKER.md)
