public abstract class Asset {
    protected String assetCode;
    protected String name;
    protected double purchasePrice;
    protected int yearsUsed;

    public Asset() {}

    public Asset(String assetCode, String name, double purchasePrice, int yearsUsed) {
        this.assetCode = assetCode;
        this.name = name;
        this.purchasePrice = purchasePrice;
        this.yearsUsed = yearsUsed;
    }

    // Getters & Setters
    public String getAssetCode() { return assetCode; }
    public void setAssetCode(String assetCode) { this.assetCode = assetCode; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public double getPurchasePrice() { return purchasePrice; }
    public void setPurchasePrice(double purchasePrice) { this.purchasePrice = purchasePrice; }

    public int getYearsUsed() { return yearsUsed; }
    public void setYearsUsed(int yearsUsed) { this.yearsUsed = yearsUsed; }

    // Phương thức trừu tượng - tính giá trị thị trường sau khấu hao
    public abstract double getMarketValue();

    @Override
    public String toString() {
        return String.format("| %-10s | %-22s | %,15.0f | %d năm |",
                assetCode, name, purchasePrice, yearsUsed);
    }
}
