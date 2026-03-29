public class NetworkDevice extends Asset {
    private int numberOfPorts;

    public NetworkDevice() {}

    public NetworkDevice(String assetCode, String name, double purchasePrice, int yearsUsed, int numberOfPorts) {
        super(assetCode, name, purchasePrice, yearsUsed);  // Dùng super() để gán thuộc tính chung
        this.numberOfPorts = numberOfPorts;
    }

    public int getNumberOfPorts() { return numberOfPorts; }
    public void setNumberOfPorts(int numberOfPorts) { this.numberOfPorts = numberOfPorts; }

    // Override: Khấu hao 10% mỗi năm
    @Override
    public double getMarketValue() {
        return purchasePrice * Math.pow(0.9, yearsUsed);
    }

    @Override
    public String toString() {
        return String.format("| %-10s | %-22s | %,15.0f | %d năm | Thiết bị mạng | Số cổng: %-4d |              | Giá trị hiện tại: %,15.0f |",
                assetCode, name, purchasePrice, yearsUsed, numberOfPorts, getMarketValue());
    }
}
