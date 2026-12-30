// Mock CNAPP data. In a real product this JSON would come from an API;
// keeping it as plain data means the UI is driven entirely by config.
export const initialDashboard = {
  categories: [
    {
      id: "cspm", name: "CSPM Executive Dashboard",
      widgets: [
        { id: "cloud-accounts", name: "Cloud Accounts", type: "donut",
          data: [ { label: "Connected", value: 2, color: "#2563eb" },
                  { label: "Not Connected", value: 2, color: "#cbd5e1" } ] },
        { id: "cloud-risk", name: "Cloud Account Risk Assessment", type: "donut",
          data: [ { label: "Failed", value: 1689, color: "#dc2626" },
                  { label: "Warning", value: 681, color: "#f59e0b" },
                  { label: "Not Available", value: 36, color: "#94a3b8" },
                  { label: "Passed", value: 7253, color: "#16a34a" } ] },
      ],
    },
    {
      id: "cwpp", name: "CWPP Dashboard",
      widgets: [
        { id: "namespace-alerts", name: "Top 5 Namespace Specific Alerts", type: "empty" },
        { id: "workload-alerts", name: "Workload Alerts", type: "empty" },
      ],
    },
    {
      id: "registry", name: "Registry Scan",
      widgets: [
        { id: "image-risk", name: "Image Risk Assessment", type: "bar",
          data: [ { label: "Critical", value: 9, color: "#7f1d1d" },
                  { label: "High", value: 150, color: "#dc2626" },
                  { label: "Medium", value: 400, color: "#f59e0b" },
                  { label: "Low", value: 800, color: "#facc15" },
                  { label: "None", value: 50, color: "#94a3b8" } ] },
        { id: "image-security", name: "Image Security Issues", type: "bar",
          data: [ { label: "Critical", value: 2, color: "#7f1d1d" },
                  { label: "High", value: 2, color: "#dc2626" },
                  { label: "Medium", value: 2, color: "#f59e0b" },
                  { label: "Low", value: 1, color: "#facc15" },
                  { label: "None", value: 1, color: "#94a3b8" } ] },
      ],
    },
  ],
};

// Every widget that CAN be added, per category (the "Add Widget" catalogue).
export const widgetCatalogue = {
  cspm: ["Cloud Accounts", "Cloud Account Risk Assessment", "IAM Risk", "Network Exposure"],
  cwpp: ["Top 5 Namespace Specific Alerts", "Workload Alerts", "Runtime Threats"],
  registry: ["Image Risk Assessment", "Image Security Issues", "Vulnerable Images"],
};
