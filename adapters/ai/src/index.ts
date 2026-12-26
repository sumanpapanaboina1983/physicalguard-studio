import type { Advisor } from "@physicalguard/advisory";
export const offlineAdvisor: Advisor = {
  async explain(reason, scope) {
    return { source: "template", text: `${scope} · ${reason}` };
  },
};
