from pathlib import Path

import numpy as np
import pandas as pd
import tensorflow as tf
from sklearn.model_selection import train_test_split


CSV_PATH = Path("austin_master_dataset.csv")
NUMERIC_FEATURES = [
    "livingAreaSqFt",
    "yearBuilt",
    "numOfBedrooms",
    "numOfBathrooms",
]
TARGET_COLUMN = "latestPrice"


def load_and_prepare() -> tuple:
    if not CSV_PATH.exists():
        raise SystemExit("austin_master_dataset.csv not found. Run previous steps first.")

    # Load
    df = pd.read_csv(CSV_PATH)

    # Filter rows with non-empty rgb_path
    df = df[df["rgb_path"].astype(str).str.len() > 0].copy()

    # Ensure numeric types for features/target
    for col in NUMERIC_FEATURES + [TARGET_COLUMN]:
        df[col] = pd.to_numeric(df[col], errors="coerce")
    df = df.dropna(subset=NUMERIC_FEATURES + [TARGET_COLUMN]).reset_index(drop=True)

    # Features and target
    x_paths = df["rgb_path"].astype(str).values
    x_num = df[NUMERIC_FEATURES].astype(np.float32).values
    y = df[TARGET_COLUMN].astype(np.float32).values

    # Split
    x_paths_train, x_paths_val, x_num_train, x_num_val, y_train, y_val = train_test_split(
        x_paths, x_num, y, test_size=0.2, random_state=42
    )

    return (x_paths_train, x_num_train, y_train), (x_paths_val, x_num_val, y_val)


def make_datasets(train_tuple: tuple, val_tuple: tuple) -> tuple:
    (x_paths_train, x_num_train, y_train) = train_tuple
    (x_paths_val, x_num_val, y_val) = val_tuple

    # Convert to tensors
    x_paths_train = tf.constant(x_paths_train)
    x_num_train = tf.constant(x_num_train, dtype=tf.float32)
    y_train = tf.constant(y_train, dtype=tf.float32)

    x_paths_val = tf.constant(x_paths_val)
    x_num_val = tf.constant(x_num_val, dtype=tf.float32)
    y_val = tf.constant(y_val, dtype=tf.float32)

    def process_example(path: tf.Tensor, numeric: tf.Tensor, label: tf.Tensor):
        # Read image
        img_bytes = tf.io.read_file(path)
        img = tf.image.decode_png(img_bytes, channels=3)
        img = tf.image.convert_image_dtype(img, tf.float32)  # [0,1]
        img = tf.image.resize(img, [128, 128])
        return (img, numeric), label

    autotune = tf.data.AUTOTUNE

    train_ds = (
        tf.data.Dataset.from_tensor_slices((x_paths_train, x_num_train, y_train))
        .map(process_example, num_parallel_calls=autotune)
        .batch(32)
        .prefetch(autotune)
    )

    val_ds = (
        tf.data.Dataset.from_tensor_slices((x_paths_val, x_num_val, y_val))
        .map(process_example, num_parallel_calls=autotune)
        .batch(32)
        .prefetch(autotune)
    )

    return train_ds, val_ds


def main() -> None:
    train_tuple, val_tuple = load_and_prepare()
    train_ds, val_ds = make_datasets(train_tuple, val_tuple)

    # Print a sample batch to verify shapes
    sample = next(iter(train_ds))
    (imgs, nums), labels = sample
    print("Images batch:", imgs.shape)
    print("Numeric batch:", nums.shape)
    print("Labels batch:", labels.shape)


if __name__ == "__main__":
    main()


