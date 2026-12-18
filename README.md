# OpenShift console plugin template

This project contains the RHAF Portal Console plugin for OpenShift 4.22

[Openshift console plugins](https://github.com/openshift/console/tree/main/frontend/packages/console-dynamic-plugin-sdk)
allow you to extend the [OpenShift web console](https://github.com/openshift/console)
at runtime, adding custom pages and other extensions. They are based on
[webpack module federation](https://webpack.js.org/concepts/module-federation/).
Plugins are registered with console using the `ConsolePlugin` custom resource
and enabled in the console operator config by a cluster administrator.

[Node.js](https://nodejs.org/en/) and [yarn](https://yarnpkg.com) are required
to build and run the example. To run OpenShift console in a container, either
[Docker](https://www.docker.com) or [podman 3.2.0+](https://podman.io) and
[oc](https://console.redhat.com/openshift/downloads) are required.

## Development

### Option 1: Local

In one terminal window, run:

1. `yarn install`
2. `yarn run start`

In another terminal window, run:

1. `oc login` (requires [oc](https://console.redhat.com/openshift/downloads) and an [OpenShift cluster](https://console.redhat.com/openshift/create))
2. `yarn run start-console` (requires [Docker](https://www.docker.com) or [podman 3.2.0+](https://podman.io))

This will run the RHAF Portal Console in a container connected to the cluster
you've logged into. The plugin HTTP server runs on port 9001 with CORS enabled.
Open <http://localhost:9000>. In the OpenShift administrator sidebar, expand
**RHAF Portal for AI** to open **Overview**, **Products**, **Clients**, or **Activity**.
Each page currently displays a placeholder.

### Option 2: CRC (OpenShift 4.22)

Before you can deploy the console on a cluster, you must build an image and
push it to an image registry.

1. Build the image:

   ```sh
   podman build -t default-route-openshift-image-registry.apps-crc.testing/rhaf-system/rhaf-portal-console:latest .
   ```

2. Log into CRC repository:

   ```sh
   podman login --tls-verify=false -u unused -p $(oc whoami -t) default-route-openshift-image-registry.apps-crc.testing
   ```

3. Push the image:

   ```sh
   podman push --tls-verify=false default-route-openshift-image-registry.apps-crc.testing/rhaf-system/rhaf-portal-console:latest
   ```

4. Deployment on cluster:

   ```sh
   helm upgrade -i rhaf-portal-console charts/openshift-console-plugin --namespace rhaf-system --set plugin.image=image-registry.openshift-image-registry svc:5000/rhaf-system/rhaf-portal-console:latest
   ```

5. Display the console:
   
   Wait for the RHAF Portal Console pod to become ready. Open
   <https://console-openshift-console.apps-crc.testing/rhaf-portal> in your browser.


## Linting

This project adds oxfmt, oxlint, and stylelint. Linting can be run with
`yarn run lint`.

Linting uses [oxlint](https://oxc.rs/docs/guide/usage/linter.html) (configured
in `.oxlintrc.json`) with type-aware rules enabled via
[tsgolint](https://github.com/oxc-project/tsgolint), and formatting uses
[oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) (configured in
`.oxfmtrc.json`). The `eslint-plugin-playwright` and
`eslint-plugin-testing-library` packages are still installed because oxlint
loads them as JS plugins for their e2e and unit test rules; the `eslint`
package itself remains installed only as their peer dependency — ESLint is
not invoked and has no configuration.

The stylelint config disallows defining colors since these cause problems with dark
mode. Use [PatternFly semantic tokens](https://www.patternfly.org/tokens/all-patternfly-tokens)
for colors instead.

The stylelint config also disallows naked element selectors like `table` and
`.pf-` or `.co-` prefixed classes. This prevents plugins from accidentally
overwriting default console styles, breaking the layout of existing pages.
Note that CSS Modules only scope class names, not element selectors, so these
rules stay necessary even in `*.module.css` files. Use CSS Modules
(`*.module.css`) for custom styles; class names are scoped automatically and
linted for kebab-case. Please don't disable these rules without understanding
how they can break console styles!

## References

- [Console Plugin SDK README](https://github.com/openshift/console/tree/main/frontend/packages/console-dynamic-plugin-sdk)
- [Customization Plugin Example](https://github.com/spadgett/console-customization-plugin)
- [Dynamic Plugin Enhancement Proposal](https://github.com/openshift/enhancements/blob/master/enhancements/console/dynamic-plugins.md)
