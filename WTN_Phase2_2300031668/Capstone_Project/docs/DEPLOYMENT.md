# Deploy the Java evaluation build on Render

This repository includes a [Dockerfile](../Dockerfile) and a [Render Blueprint](../../../render.yaml). The build compiles Java and packages the browser assets. The runtime exposes the gateway on the platform port and keeps the seven internal HTTP services on loopback. No separate frontend host is necessary.

## Create the service

1. Use the [Wipro repository](https://github.com/2300031668/Wipro). Confirm that the main branch contains the root-level render.yaml and the expanded project under WTN_Phase2_2300031668/Capstone_Project.
2. In the [Render dashboard](https://dashboard.render.com/), create a **Blueprint** from the repository. Select the main branch and the default Blueprint path.
3. Confirm the service root is `WTN_Phase2_2300031668/Capstone_Project`. The Dockerfile uses this directory as its build context.
4. Review the plan before applying. This Blueprint requests one **Free** web service. Stop if the dashboard presents a paid plan or a payment commitment you do not want.
5. Wait for the deploy log to show **Orbit LMS is ready**. Open the generated HTTPS URL. The path `/healthz` should return `ready`.
6. In the service environment, locate the generated `ORBIT_ACCESS_KEY`. At the browser prompt use the username **evaluator** and the generated value as the password. Then select a local practice role on the Orbit page.

If configuring a web service manually, select Docker, Free and the project directory. Set a unique random `ORBIT_ACCESS_KEY` of 20–128 printable ASCII characters without spaces. A 32-byte random hex string is suitable. Configure the health check path as `/healthz`. The gateway refuses to start without a valid key in hosting mode.

## Storage and access

The instance is for supervised evaluation with sample data. Free web services can sleep after 15 idle minutes. Their local files are lost on sleep, restart or redeployment. The next start restores the bundled examples. The local desktop profile retains data between launches.

Only share the gateway password privately with trusted evaluators. Anyone with the gateway password can access all three demo roles. Signing out of Orbit ends the app session. Close the private browser window to clear cached HTTP credentials. Do not publish the access key in source, screenshots, GitHub issues or a README.

## Verify before sharing

Open the HTTPS URL in a private window. Check the gateway prompt, then complete the [evaluation walkthrough](EVALUATION.md). Share the verified URL and repository link with the evaluator. Keep the local JAR available if the free service is waking up.

Official references — [Free service limits](https://render.com/docs/free), [web service ports](https://render.com/docs/web-services), [Blueprint configuration](https://render.com/docs/blueprint-spec).
