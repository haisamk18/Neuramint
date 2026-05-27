def generate_ai_insight(data, probability):

    insights = []

    severity = "LOW"

    maintenance = "Routine monitoring recommended."

    # RPM analysis
    if data["rotational_speed"] > 2800:
        insights.append(
            "Abnormal high rotational speed detected."
        )

    # Torque analysis
    if data["torque"] > 75:
        insights.append(
            "Critical torque instability observed."
        )

    # Temperature analysis
    if data["process_temperature"] > 340:
        insights.append(
            "Process temperature exceeds safe operating threshold."
        )

    if data["air_temperature"] > 330:
        insights.append(
            "Ambient thermal conditions are unusually high."
        )

    # Tool wear analysis
    if data["tool_wear"] > 200:
        insights.append(
            "Tool wear progression indicates possible mechanical degradation."
        )

    # Risk severity
    if probability > 0.75:

        severity = "CRITICAL"

        maintenance = (
            "Immediate maintenance intervention required."
        )

    elif probability > 0.45:

        severity = "MODERATE"

        maintenance = (
            "Preventive maintenance advised within operational cycle."
        )

    if len(insights) == 0:

        insights.append(
            "System operating within optimal industrial thresholds."
        )

    return {
        "severity": severity,
        "maintenance_recommendation": maintenance,
        "insights": insights
    }