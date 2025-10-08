import tensorflow as tf
# CHANGE 1: Import the new model
from tensorflow.keras.applications import ResNet50

def build_multimodal_model(num_numeric_features: int) -> tf.keras.Model:
    print("--- RUNNING WITH ResNet50 MODEL ---")

    # --- Image Branch with ResNet50 ---
    image_input = tf.keras.Input(shape=(128, 128, 3), name="image_input")

    # CHANGE 2: Use ResNet50 instead of EfficientNetB0
    base_model = ResNet50(
        include_top=False,
        weights="imagenet",
        input_shape=(128, 128, 3)
    )
    base_model.trainable = False
    x = base_model(image_input, training=False)
    
    # --- The rest of your script remains exactly the same ---
    
    x = tf.keras.layers.GlobalAveragePooling2D()(x)
    x = tf.keras.layers.Dense(32, activation="relu")(x)

    # Tabular Branch
    tabular_input = tf.keras.Input(shape=(num_numeric_features,), name="tabular_input")
    t = tf.keras.layers.Dense(16, activation="relu")(tabular_input)

    # Fusion
    merged = tf.keras.layers.Concatenate()([x, t])
    merged = tf.keras.layers.Dense(32, activation="relu")(merged)
    output = tf.keras.layers.Dense(1, name="price")(merged)

    # Final Model
    model = tf.keras.Model(inputs=[image_input, tabular_input], outputs=output)
    model.compile(optimizer="adam", loss="mean_absolute_error")
    
    model.summary()
    return model

if __name__ == "__main__":
    # Example: 4 numeric features
    build_multimodal_model(4)