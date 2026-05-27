import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib

# Load dataset
DATA_PATH = "../../../dataset/predictive_maintenance.csv"

df = pd.read_csv(DATA_PATH)

print("\nDataset Columns:\n")
print(df.columns)

# Drop unnecessary columns
df = df.drop(columns=["UDI", "Product ID", "Failure Type"], errors="ignore")

# Convert machine Type to numerical values
df["Type"] = df["Type"].map({
    "L": 0,
    "M": 1,
    "H": 2
})

# Features and target
X = df.drop(columns=["Target"])
y = df["Target"]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Train Random Forest model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X_train, y_train)

# Predictions
y_pred = model.predict(X_test)

# Accuracy
accuracy = accuracy_score(y_test, y_pred)

print(f"\nModel Accuracy: {accuracy:.4f}\n")

print("Classification Report:\n")
print(classification_report(y_test, y_pred))

# Save trained model
MODEL_PATH = "predictive_maintenance_model.pkl"

joblib.dump(model, MODEL_PATH)

print(f"\nModel saved at: {MODEL_PATH}")