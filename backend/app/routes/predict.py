from fastapi import APIRouter
from pydantic import BaseModel

import joblib
import numpy as np
import os

from app.utils.ai_insights import generate_ai_insight

router = APIRouter()

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "../model/predictive_maintenance_model.pkl"
)

model = joblib.load(MODEL_PATH)

class SensorData(BaseModel):

    Type: int

    air_temperature: float

    process_temperature: float

    rotational_speed: float

    torque: float

    tool_wear: float


@router.post("/predict")
def predict(data: SensorData):

    features = np.array([[
        data.Type,
        data.air_temperature,
        data.process_temperature,
        data.rotational_speed,
        data.torque,
        data.tool_wear
    ]])

    prediction = model.predict(features)[0]

    probability = model.predict_proba(features)[0][1]

    telemetry_data = {
        "Type": data.Type,
        "air_temperature": data.air_temperature,
        "process_temperature": data.process_temperature,
        "rotational_speed": data.rotational_speed,
        "torque": data.torque,
        "tool_wear": data.tool_wear
    }

    ai_analysis = generate_ai_insight(
        telemetry_data,
        probability
    )

    return {
        "machine_failure_prediction": int(prediction),

        "failure_probability": round(
            float(probability),
            4
        ),

        "ai_analysis": ai_analysis
    }