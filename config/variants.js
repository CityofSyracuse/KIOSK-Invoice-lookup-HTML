// which tiles show per site

(function () {
  const VALID_VARIANTS = ["cpc", "mvb", "dev"];

  function resolveVariant() {
    const qp = new URLSearchParams(location.search).get("site");

    if (qp) {
      const normalized = qp.toLowerCase().trim();
      if (VALID_VARIANTS.includes(normalized)) {
        return normalized;
      }
    }

    // Hostname fallback
    const host = location.hostname.toLowerCase();

    if (host.includes("cpc")) return "cpc";
    if (host.includes("mvb")) return "mvb";
    if (host.includes("dev")) return "dev";

    // default
    return "mvb";
  }

  window.VARIANTS = {
    cpc: {
      tiles: ["taxes", "schoolBus", "notify"],
      order: ["taxes", "schoolBus", "dispute", "parking", "health", "notify"],
    },

    mvb: {
      tiles: ["schoolBus", "notify"],
      order: ["schoolBus", "parking", "health", "notify"],
    },

    dev: {
      tiles: ["taxes", "schoolBus", "dispute", "parking", "health", "notify"],
      order: ["taxes", "schoolBus", "dispute", "parking", "health", "notify"],
    },
  };

  window.resolveVariant = resolveVariant;
})();
