from fastapi import APIRouter
from app.utils.motor_simulator import generate_motor_data

router = APIRouter()

@router.get("/telemetry")
def get_telemetry():
    return generate_motor_data()