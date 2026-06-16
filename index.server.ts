// SDK-only extension: no host imports — just a doc type + a New-menu template.
export default {
  id: "demo-install",
  version: "0.1.0",
  description: "Test SDK-only extension installed from a repo.",
  docType: "demo",
  template: {
    id: "demo",
    label: "Demo doc",
    icon: "🧪",
    generateContent: () => "---\ntype: demo\n---\n\n# Installed from a repo\n\nThis doc type came from a drop-in extension.\n",
  },
};
