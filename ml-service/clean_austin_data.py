import pandas as pd


ESSENTIAL_COLUMNS = [
    "latitude",
    "longitude",
    "latestPrice",
    "livingAreaSqFt",
    "yearBuilt",
    "numOfBedrooms",
    "numOfBathrooms",
]


def main() -> None:
    # 1. Load the dataset
    df = pd.read_csv("austin_data.csv")

    # 2. Select only essential columns
    df = df[ESSENTIAL_COLUMNS]

    # 3. Drop rows with missing values in selected columns
    df = df.dropna(subset=ESSENTIAL_COLUMNS)

    # 4. Remove outliers: price > $2,000,000 or livingAreaSqFt < 500
    df = df[(df["latestPrice"] <= 2_000_000) & (df["livingAreaSqFt"] >= 500)]

    # 5. Save the cleaned data
    output_path = "austin_properties_cleaned.csv"
    df.to_csv(output_path, index=False)

    # 6. Print total number of rows remaining
    print(len(df))


if __name__ == "__main__":
    main()


