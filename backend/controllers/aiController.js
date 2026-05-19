const aiAnalyze = async (req, res) => {

  try {

    const { description } = req.body;

    const text = description.toLowerCase();

    let priority = "Low";
    let department = "General Department";

    if (
      text.includes("electricity") ||
      text.includes("wire") ||
      text.includes("short circuit")
    ) {
      priority = "High";
      department = "Electricity Department";
    }

    else if (
      text.includes("water") ||
      text.includes("pipeline") ||
      text.includes("leakage")
    ) {
      priority = "Medium";
      department = "Water Department";
    }

    else if (
      text.includes("garbage") ||
      text.includes("dirty") ||
      text.includes("waste")
    ) {
      priority = "Medium";
      department = "Sanitation Department";
    }

    const summary =
      description.length > 80
        ? description.substring(0, 80) + "..."
        : description;

    const responseMessage =
      "Your complaint has been successfully registered and forwarded to the concerned department.";

    res.json({
      priority,
      department,
      summary,
      response: responseMessage
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "AI Analysis Failed"
    });
  }
};

module.exports = {
  aiAnalyze
};