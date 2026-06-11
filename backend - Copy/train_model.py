import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder
import joblib

# =========================
# 1. Load dataset
# =========================
df = pd.read_csv("dataset.csv")  # change filename if needed

# =========================
# 2. Split features & target
# IMPORTANT: change "prognosis" if your column name is different
# =========================
X = df.drop("prognosis", axis=1)
y = df["prognosis"]

# =========================
# 3. Encode target labels
# (e.g., "Fungal infection" → 0, 1, 2...)
# =========================
label_encoder = LabelEncoder()
y = label_encoder.fit_transform(y)

# =========================
# 4. Ensure X is numeric
# (important if dataset has strings)
# =========================
X = pd.get_dummies(X)

# =========================
# 5. Train-test split
# =========================
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# =========================
# 6. Train model
# =========================
model = DecisionTreeClassifier()
model.fit(X_train, y_train)

# =========================
# 7. Check accuracy
# =========================
accuracy = model.score(X_test, y_test)
print("Model Accuracy:", accuracy)

# =========================
# 8. Save model + encoder
# =========================
joblib.dump(model, "model.pkl")
joblib.dump(label_encoder, "label_encoder.pkl")
joblib.dump(X.columns, "columns.pkl")

print("Model saved successfully!")