import tensorflow as tf
# Ensure your other script names match these imports
from tf_pipeline_from_master import make_datasets, load_and_prepare
from model_def import build_multimodal_model

def main():
    """Main training script."""
    print("--- 1. Loading and Preparing Datasets ---")
    train_tuple, val_tuple = load_and_prepare()
    train_ds, val_ds = make_datasets(train_tuple, val_tuple)

    # Determine the number of tabular features from the data
    _, x_num_train, _ = train_tuple
    num_tabular_features = x_num_train.shape[1]
    print(f"--- Detected {num_tabular_features} numerical features. ---")

    print("--- 2. Building the Model ---")
    model = build_multimodal_model(num_tabular_features)

    # Callbacks for efficient training
    checkpoint_cb = tf.keras.callbacks.ModelCheckpoint(
        "best_model.weights.h5", save_best_only=True, save_weights_only=True, monitor="val_loss"
    )
    early_stopping_cb = tf.keras.callbacks.EarlyStopping(
        patience=5, monitor="val_loss", restore_best_weights=True
    )

    print("--- 3. Starting Model Training ---")
    model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=50,
        callbacks=[checkpoint_cb, early_stopping_cb],
    )

    print("--- 4. Training Complete. Evaluating Best Model ---")
    final_loss = model.evaluate(val_ds)
    print(f"Final Validation Loss (Mean Absolute Error): ${final_loss:,.2f}")

    print("--- 5. Saving Final Model ---")
    model.save("property_price_model.keras")
    print("Model saved to 'property_price_model.keras'")


if __name__ == "__main__":
    main()