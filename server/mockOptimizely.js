// In-memory feature flags (Optimizely-style)

const featureFlags = {
    new_homepage: true,
    beta_banner: false,
  };
  
  function isFeatureEnabled(featureKey, userId) {
    return featureFlags[featureKey] ?? false;
  }
  
  function setFeatureFlag(featureKey, value) {
    featureFlags[featureKey] = value;
    return featureFlags[featureKey];
  }
  
  module.exports = {
    isFeatureEnabled,
    setFeatureFlag,
  };
  