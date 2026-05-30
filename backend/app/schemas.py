from pydantic import BaseModel, Field

class HeartInput(BaseModel):
    age: int = Field(..., ge=1, le=120, example=52)
    sex: int = Field(..., ge=0, le=1, example=1)
    cp: int = Field(..., ge=0, le=3, example=0)
    trestbps: int = Field(..., ge=80, le=250, example=125)
    chol: int = Field(..., ge=100, le=600, example=212)
    fbs: int = Field(..., ge=0, le=1, example=0)
    restecg: int = Field(..., ge=0, le=2, example=1)
    thalach: int = Field(..., ge=60, le=250, example=168)
    exang: int = Field(..., ge=0, le=1, example=0)
    oldpeak: float = Field(..., ge=0.0, le=10.0, example=1.0)
    slope: int = Field(..., ge=0, le=2, example=2)
    ca: int = Field(..., ge=0, le=3, example=2)
    thal: int = Field(..., ge=0, le=3, example=2)

    class Config:
        json_schema_extra = {
            "example": {
                "age": 52, "sex": 1, "cp": 0, "trestbps": 125,
                "chol": 212, "fbs": 0, "restecg": 1, "thalach": 168,
                "exang": 0, "oldpeak": 1.0, "slope": 2, "ca": 2, "thal": 2
            }
        }

class PredictionOutput(BaseModel):
    prediction: int
    probability: float
    risk_level: str
    message: str
