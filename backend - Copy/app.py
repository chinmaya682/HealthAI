from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd

# ======================
# APP SETUP
# ======================
app = Flask(__name__)
CORS(app)

# ======================
# LOAD MODEL FILES
# ======================
model = joblib.load("model.pkl")
le = joblib.load("label_encoder.pkl")
columns = joblib.load("columns.pkl")

# ======================
# MEDICINE DATABASE
# ======================
medicine_dict = {
    "Fungal infection": "Clotrimazole Cream",
    "Allergy": "Cetirizine",
    "GERD": "Antacids",
    "Common Cold": "Paracetamol"
}

# ======================
# HOME ROUTE
# ======================
@app.route("/")
def home():
    return jsonify({"message": "Backend Running Successfully"})

# ======================
# PREDICT ROUTE
# ======================
@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    # Convert input dict to DataFrame
    input_data = pd.DataFrame([data])

    # Ensure same columns as training
    input_data = pd.get_dummies(input_data)

    # Reindex to match training columns (VERY IMPORTANT)
    input_data = input_data.reindex(columns=columns, fill_value=0)

    # Prediction
    prediction = model.predict(input_data)

    disease = le.inverse_transform(prediction)[0]

    # Confidence
    probabilities = model.predict_proba(input_data)
    confidence = float(np.max(probabilities) * 100)

    # Medicine suggestion
    medicine = medicine_dict.get(disease, "Consult Doctor")

    return jsonify({
        "disease": disease,
        "confidence": confidence,
        "medicine": medicine
    })

# ======================
# RUN SERVER
# ======================
if __name__ == "__main__":
    app.run(debug=True)