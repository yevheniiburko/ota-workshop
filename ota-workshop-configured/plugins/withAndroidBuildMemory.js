const {
  createRunOncePlugin,
  withAppBuildGradle,
  withGradleProperties,
} = require("expo/config-plugins");

/**
 * Survives `expo prebuild` / EAS Build (unlike hand-editing android/).
 * Fixes local Metaspace OOMs in kspReleaseKotlin + lintVitalAnalyzeRelease.
 */
function withAndroidBuildMemory(config) {
  config = withGradleProperties(config, (config) => {
    const props = config.modResults;

    const setProp = (key, value) => {
      const existing = props.find((item) => item.type === "property" && item.key === key);
      if (existing) {
        existing.value = value;
      } else {
        props.push({ type: "property", key, value });
      }
    };

    setProp("org.gradle.jvmargs", "-Xmx4096m -XX:MaxMetaspaceSize=1536m");
    setProp("kotlin.daemon.jvmargs", "-Xmx2048m -XX:MaxMetaspaceSize=1024m");
    // Less parallel worker pressure on 16GB machines / local EAS builds.
    setProp("org.gradle.workers.max", "2");

    return config;
  });

  config = withAppBuildGradle(config, (config) => {
    if (config.modResults.contents.includes("checkReleaseBuilds")) {
      return config;
    }

    config.modResults.contents = config.modResults.contents.replace(
      /androidResources\s*\{[\s\S]*?\n\s*\}/,
      (match) =>
        `${match}\n    lint {\n        checkReleaseBuilds false\n        abortOnError false\n    }`
    );

    return config;
  });

  return config;
}

module.exports = createRunOncePlugin(
  withAndroidBuildMemory,
  "with-android-build-memory",
  "1.0.0"
);
