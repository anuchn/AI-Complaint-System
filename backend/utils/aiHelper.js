const analyzeComplaint = (description) => {

  let priority = "Low";
  let department = "General Department";

  if (description.toLowerCase().includes("water")) {
    department = "Water Department";
  }

  if (description.toLowerCase().includes("electricity")) {
    priority = "High";
    department = "Electricity Department";
  }

  if (description.toLowerCase().includes("garbage")) {
    department = "Sanitation Department";
  }

  return {
    priority,
    department,
    summary: description.slice(0, 50),
    response: "Complaint registered successfully"
  };
};

module.exports = analyzeComplaint;