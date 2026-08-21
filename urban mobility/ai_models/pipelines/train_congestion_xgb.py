"""
XGBoost Event Congestion & Travel Delay Prediction Pipeline
Features: expected_attendees, venue_road_capacity, event_hour, is_weekend, rainfall
Target: speed_reduction_percent
"""
import numpy as np
import pandas as pd
import pickle
import os

def train_congestion_xgb():
    print("[AI PIPELINE] Generating synthetic urban event traffic dataset...")
    np.random.seed(101)
    n = 3000
    attendees = np.random.randint(1000, 80000, n)
    road_cap = np.random.randint(1000, 5000, n)
    event_hour = np.random.randint(7, 23, n)
    rainfall = np.random.uniform(0, 50, n)
    
    demand_ratio = attendees / road_cap
    speed_drop = np.minimum(90.0, demand_ratio * 18.0 + (rainfall * 0.4) + np.random.normal(0, 3, n))
    
    df = pd.DataFrame({
        "expected_attendees": attendees,
        "road_capacity": road_cap,
        "event_hour": event_hour,
        "rainfall_mm_hr": rainfall,
        "speed_reduction_pct": speed_drop
    })
    
    try:
        from xgboost import XGBRegressor
        from sklearn.model_selection import train_test_split
        
        X = df.drop("speed_reduction_pct", axis=1)
        y = df["speed_reduction_pct"]
        
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        print("[AI PIPELINE] Fitting XGBoost Regressor for Event Traffic Impact...")
        xgb = XGBRegressor(n_estimators=150, learning_rate=0.05, max_depth=6, random_state=42)
        xgb.fit(X_train, y_train)
        
        score = xgb.score(X_test, y_test)
        print(f"[AI PIPELINE] XGBoost Congestion Model R^2 Score: {score:.4f}")
        
        os.makedirs("ai_models/weights", exist_ok=True)
        with open("ai_models/weights/congestion_xgb.pkl", "wb") as f:
            pickle.dump(xgb, f)
        print("[AI PIPELINE] Saved pickled model to ai_models/weights/congestion_xgb.pkl")
    except Exception as e:
        print(f"[AI PIPELINE] XGBoost training execution note: {str(e)}")

if __name__ == "__main__":
    train_congestion_xgb()
