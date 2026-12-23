
import { firstAidRules } from "./firstAidRules";

export function evaluatePatient(data) {
  const {
    condition,
    age,
    unconscious,
    abnormalBreathing,
    severeBleeding,
    chestPain,
    strokeSigns,
    severeAllergy,
    notes
  } = data;

  // Global emergency rules have the highest priority.
  if (
    unconscious === "yes" ||
    abnormalBreathing === "yes" ||
    severeBleeding === "yes" ||
    chestPain === "yes" ||
    strokeSigns === "yes" ||
    severeAllergy === "yes"
  ) {
    const emergencies = [];

    if (unconscious === "yes") emergencies.push("Unconsciousness");
    if (abnormalBreathing === "yes") emergencies.push("Abnormal breathing");
    if (severeBleeding === "yes") emergencies.push("Severe bleeding");
    if (chestPain === "yes") emergencies.push("Chest pain");
    if (strokeSigns === "yes") emergencies.push("Possible stroke");
    if (severeAllergy === "yes") emergencies.push("Possible severe allergic reaction");

    return {
      level: "critical",
      title: "Emergency Warning",
      description:
        "One or more potentially life-threatening warning signs were reported.",
      emergency: true,
      alerts: emergencies,
      steps: [
        "Call your local emergency medical service immediately.",
        "Follow the emergency dispatcher's instructions.",
        "Do not leave the person alone.",
        "Monitor responsiveness and breathing.",
        "If the person is unresponsive and not breathing normally, begin CPR and use an AED if available."
      ],
      warnings: [
        "Do not delay emergency care while using this application."
      ]
    };
  }

  const rule = firstAidRules[condition];

  if (!rule) {
    return {
      level: "unknown",
      title: "Assessment Incomplete",
      description: "The system cannot identify an appropriate first-aid rule.",
      emergency: false,
      steps: [
        "Seek assessment from a qualified healthcare professional.",
        "If the condition worsens or an emergency warning sign develops, call emergency services."
      ],
      warnings: [
        "This system cannot diagnose medical conditions."
      ]
    };
  }

  return {
    ...rule,
    level: rule.emergency ? "high" : "moderate",
    emergency: rule.emergency,
    patientAge: age,
    notes,
    description: rule.description
  };
}
